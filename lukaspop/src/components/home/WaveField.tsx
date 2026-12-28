"use client";

import { useEffect, useRef } from "react";
import type * as Three from "three";

const COLS = 46;
const ROWS = 30;
const WIDTH = 46;
const DEPTH = 30;

/**
 * Low-poly surface behind the hero. The pointer lifts it and carries a light in the accent color,
 * a click sends a ripple through it. Listens on the parent element, so text on top does not block it.
 */
export default function WaveField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const area = canvas?.parentElement;
    if (!canvas || !area) return;

    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const THREE: typeof Three = await import("three");
      if (cancelled) return;

      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer: Three.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        return; // No WebGL, the plain background stays
      }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 11, 13);
      camera.lookAt(0, 0, -1);

      const geometry = new THREE.PlaneGeometry(WIDTH, DEPTH, COLS, ROWS).toNonIndexed();
      geometry.rotateX(-Math.PI / 2);
      const position = geometry.getAttribute("position") as Three.BufferAttribute;
      // Uneven grid, so it reads as facets and not as a net
      const jitter = (x: number, z: number, k: number) => {
        const n = Math.sin(x * 12.9898 + z * 78.233 + k * 37.7) * 43758.5453;
        return (n - Math.floor(n) - 0.5) * 0.62;
      };
      const base = new Float32Array(position.count * 3);
      for (let i = 0; i < position.count; i++) {
        const x = Math.round(position.getX(i) * 100) / 100;
        const z = Math.round(position.getZ(i) * 100) / 100;
        base[i * 3] = x + jitter(x, z, 1);
        base[i * 3 + 1] = jitter(x, z, 2);
        base[i * 3 + 2] = z + jitter(x, z, 3);
      }
      const tint = new THREE.BufferAttribute(new Float32Array(position.count * 3), 3);
      geometry.setAttribute("color", tint);

      const material = new THREE.MeshPhongMaterial({
        flatShading: true,
        vertexColors: true,
        shininess: 12,
      });
      scene.add(new THREE.Mesh(geometry, material));
      const ambient = new THREE.AmbientLight(0xffffff);
      const sun = new THREE.DirectionalLight(0xffffff);
      sun.position.set(-6, 9, 3);
      const lamp = new THREE.PointLight(0xffffff, 1, 11, 1.4);
      scene.add(ambient, sun, lamp);

      const surface = new THREE.Color();
      const accent = new THREE.Color();
      let shade = 0;
      const paint = () => {
        const style = getComputedStyle(document.documentElement);
        const light = document.documentElement.dataset.theme === "light";
        surface.set(light ? "#d6d6d6" : "#2a2a2a");
        accent.set(style.getPropertyValue("--color-primary").trim());
        ambient.intensity = light ? 0.72 : 0.3;
        sun.intensity = light ? 0.42 : 0.75;
        material.specular.set(light ? "#000000" : "#222222");
        lamp.color.copy(accent);
        lamp.intensity = light ? 0 : 2.1;
        shade = light ? 0.55 : 0; // colored light would burn out on a light surface
        if (still) draw(0);
      };

      const pointer = { x: 4, z: -1, lift: 0 };
      const target = { x: 4, z: -1, active: false };
      const ripples: { x: number; z: number; start: number }[] = [];
      const ray = new THREE.Raycaster();
      const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const hit = new THREE.Vector3();
      const locate = (e: PointerEvent) => {
        const r = area.getBoundingClientRect();
        const at = new THREE.Vector2(
          ((e.clientX - r.left) / r.width) * 2 - 1,
          1 - ((e.clientY - r.top) / r.height) * 2
        );
        ray.setFromCamera(at, camera);
        return ray.ray.intersectPlane(ground, hit);
      };

      const draw = (seconds: number) => {
        if (!target.active) {
          target.x = Math.sin(seconds * 0.35) * 8;
          target.z = Math.cos(seconds * 0.27) * 3 - 2;
        }
        pointer.x += (target.x - pointer.x) * 0.07;
        pointer.z += (target.z - pointer.z) * 0.07;
        pointer.lift += ((target.active ? 1 : 0.35) - pointer.lift) * 0.05;
        while (ripples.length && seconds - ripples[0].start > 3.2) ripples.shift();

        for (let i = 0; i < position.count; i++) {
          const x = base[i * 3];
          const z = base[i * 3 + 2];
          let y =
            base[i * 3 + 1] +
            Math.sin(x * 0.42 + seconds * 0.55) * 0.42 +
            Math.sin(z * 0.55 - seconds * 0.45 + x * 0.2) * 0.38;
          const near = (x - pointer.x) ** 2 + (z - pointer.z) ** 2;
          y += Math.exp(-near / 7) * 1.5 * pointer.lift;
          let glow = Math.exp(-near / 14) * shade;
          for (const ripple of ripples) {
            const age = seconds - ripple.start;
            const ring = Math.hypot(x - ripple.x, z - ripple.z) - age * 9;
            const wave = Math.exp(-(ring * ring) / 2.2) * Math.exp(-age * 0.9);
            y += wave * 2.1;
            glow = Math.max(glow, wave);
          }
          position.setXYZ(i, x, y, z);
          tint.setXYZ(
            i,
            surface.r + (accent.r - surface.r) * glow,
            surface.g + (accent.g - surface.g) * glow,
            surface.b + (accent.b - surface.b) * glow
          );
        }
        position.needsUpdate = true;
        tint.needsUpdate = true;
        lamp.position.set(pointer.x, 2.6, pointer.z);
        renderer.render(scene, camera);
      };

      let frame = 0;
      const loop = (now: number) => {
        draw(now / 1000);
        frame = requestAnimationFrame(loop);
      };

      const onMove = (e: PointerEvent) => {
        // A finger on the hero is scrolling, only a tap makes a wave
        if (e.pointerType === "touch" || !locate(e)) return;
        target.x = hit.x;
        target.z = hit.z;
        target.active = true;
      };
      const onLeave = () => (target.active = false);
      const onClick = (e: MouseEvent) => {
        if (!locate(e as PointerEvent)) return;
        ripples.push({ x: hit.x, z: hit.z, start: performance.now() / 1000 });
      };
      const resize = () => {
        const { clientWidth: w, clientHeight: h } = area;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        if (still) draw(0);
      };

      const sizes = new ResizeObserver(resize);
      const visible = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
      });
      const theme = new MutationObserver(paint);
      resize();
      paint();
      sizes.observe(area);
      visible.observe(area);
      theme.observe(document.documentElement, { attributeFilter: ["data-theme", "data-accent"] });
      if (!still) {
        area.addEventListener("pointermove", onMove);
        area.addEventListener("pointerleave", onLeave);
        area.addEventListener("click", onClick);
      }
      canvas.style.opacity = "1";

      cleanup = () => {
        cancelAnimationFrame(frame);
        sizes.disconnect();
        visible.disconnect();
        theme.disconnect();
        area.removeEventListener("pointermove", onMove);
        area.removeEventListener("pointerleave", onLeave);
        area.removeEventListener("click", onClick);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    };

    init();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700"
    />
  );
}
