"use client";

import { useEffect, useRef } from "react";

const SECONDS = 16;
const COLORS = [
  "255 255 255",
  "255 36 85",
  "255 176 46",
  "74 222 128",
  "92 200 255",
  "190 110 255",
];
const TURN = Math.PI * 2;
/** A steady "random" number for each tile and spot */
const hash = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5453) % 1;
const ease = (x: number) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;

/** Spots thrown by the mirrors. They follow the real geometry, so they curve and stretch. */
function drawSpots(ctx: CanvasRenderingContext2D, w: number, h: number, y0: number, time: number) {
  const reach = Math.max(w, h) * 0.42;
  for (let row = 0; row < 11; row++) {
    const lat = -0.35 + row * 0.15;
    const count = Math.round(26 * Math.cos(lat));
    for (let i = 0; i < count; i++) {
      const id = row * 40 + i;
      const lon = (i / count) * TURN + row * 0.4 + time * 0.32;
      const depth = Math.cos(lat) * Math.cos(lon);
      if (depth < 0.16) continue;
      const x = (Math.cos(lat) * Math.sin(lon) * reach) / depth;
      const y = (Math.sin(lat) * reach) / depth;
      const size = (Math.max(w, h) * 0.0085 * (0.8 + hash(id) * 0.6)) / Math.sqrt(depth);
      ctx.fillStyle = `rgb(${COLORS[Math.floor(hash(id + 9) * COLORS.length)]} / ${0.75 * Math.sqrt(depth)})`;
      ctx.beginPath();
      ctx.ellipse(w / 2 + x, y0 + y, size / depth ** 0.6, size, Math.atan2(y, x), 0, TURN);
      ctx.fill();
    }
  }
}

/** Colored stage lights swaying from the ceiling */
function drawBeams(ctx: CanvasRenderingContext2D, w: number, h: number, time: number) {
  for (let i = 0; i < 5; i++) {
    const x = (w * (i + 0.5)) / 5;
    const angle = Math.sin(time * (0.55 + i * 0.09) + i * 1.9) * 0.6;
    const length = h * 1.25;
    const light = ctx.createLinearGradient(0, 0, 0, length);
    light.addColorStop(0, `rgb(${COLORS[i + 1]} / 0.13)`);
    light.addColorStop(1, `rgb(${COLORS[i + 1]} / 0)`);
    ctx.save();
    ctx.translate(x, -10);
    ctx.rotate(angle);
    ctx.fillStyle = light;
    // Narrower cones over each other make the edges fade out
    for (let width = 0.15; width > 0.02; width -= 0.025) {
      ctx.beginPath();
      ctx.moveTo(-2, 0);
      ctx.lineTo(2, 0);
      ctx.lineTo(length * width, length);
      ctx.lineTo(-length * width, length);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawBall(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, time: number) {
  ctx.strokeStyle = "#8a8a8a";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, 0);
  ctx.lineTo(x, y - r);
  ctx.stroke();
  ctx.fillStyle = "#17171a";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TURN);
  ctx.fill();

  const rows = 16;
  for (let row = 0; row < rows; row++) {
    const top = -Math.PI / 2 + (row / rows) * Math.PI;
    const bottom = top + (Math.PI / rows) * 0.88;
    const middle = (top + bottom) / 2;
    const count = Math.max(4, Math.round(rows * 2 * Math.cos(middle)));
    for (let i = 0; i < count; i++) {
      const left = (i / count) * TURN + time * 0.5;
      const right = left + (TURN / count) * 0.88;
      const lon = (left + right) / 2;
      if (Math.cos(lon) < 0.05) continue;
      const id = row * 50 + i;
      // Every mirror is tilted a little differently, so they light up one after another
      const facing = Math.cos(lon - 0.5 + (hash(id) - 0.5) * 1.6) * Math.cos(middle + 0.5);
      const shine = Math.max(0, facing) ** 5;
      const tint = COLORS[Math.floor(hash(id + 3) * COLORS.length)];
      ctx.fillStyle = `rgb(${70 + 185 * shine} ${74 + 181 * shine} ${84 + 171 * shine})`;
      ctx.beginPath();
      for (const [a, b] of [
        [left, top],
        [right, top],
        [right, bottom],
        [left, bottom],
      ])
        ctx.lineTo(x + r * Math.cos(b) * Math.sin(a), y + r * Math.sin(b));
      ctx.fill();
      if (hash(id + 7) > 0.55) {
        ctx.fillStyle = `rgb(${tint} / ${0.55 * (1 - shine)})`;
        ctx.fill();
      }
    }
  }
}

/** The light goes down, a mirror ball comes from the ceiling and its lights sweep the page. */
export default function Disco({ onEnd }: { onEnd: () => void }) {
  const dim = useRef<HTMLDivElement>(null);
  const lights = useRef<HTMLCanvasElement>(null);
  const ball = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const light = lights.current!.getContext("2d")!;
    const front = ball.current!.getContext("2d")!;
    const density = Math.min(2, devicePixelRatio);
    let start = 0;
    let raf = 0;

    const frame = (now: number) => {
      start ||= now;
      const time = (now - start) / 1000;
      if (time > SECONDS) return onEnd();
      const w = innerWidth;
      const h = innerHeight;
      const r = Math.min(84, Math.max(46, w * 0.055));
      const leave = ease((time - SECONDS + 1.2) / 1.2);
      const strength = ease((time - 0.5) / 1.2) * (1 - leave);
      const y = -r + (h * 0.12 + r * 2) * (ease(time / 1.3) - leave);

      dim.current!.style.opacity = `${strength}`;
      // Half the resolution: cheaper and the edges of the lights come out soft
      light.canvas.width = w / 2;
      light.canvas.height = h / 2;
      light.scale(0.5, 0.5);
      light.globalAlpha = strength;
      light.globalCompositeOperation = "lighter";
      drawBeams(light, w, h, time);
      drawSpots(light, w, h, y, time);

      const area = Math.round(h * 0.12 + r * 3);
      front.canvas.width = r * 3 * density;
      front.canvas.height = area * density;
      front.canvas.style.width = `${r * 3}px`;
      front.canvas.style.height = `${area}px`;
      front.scale(density, density);
      drawBall(front, r * 1.5, y, r, time);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onEnd();
    addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("keydown", onKey);
    };
  }, [onEnd]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40">
      <div ref={dim} className="absolute inset-0 bg-[#07040f]/60 opacity-0" />
      <canvas ref={lights} className="absolute inset-0 h-full w-full mix-blend-screen" />
      <canvas ref={ball} className="absolute top-0 left-1/2 -translate-x-1/2" />
    </div>
  );
}
