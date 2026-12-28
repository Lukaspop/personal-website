"use client";

import { useEffect, useRef } from "react";
import { useSite } from "@/lib/site";

const W = 1008;
const H = 1312;
/** Sharper on dense displays */
const SCALE = 1.5;

/** Computed from the photo ahead of time */
interface Mesh {
  /** x, y of every corner */
  points: number[];
  /** Three corners and a tone from 0 to 99, sorted from the phone outwards */
  triangles: number[];
}

/** His portrait made of triangles, they spread from the phone. */
export default function Portrait({ label }: { label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawn = useRef(false);
  const { light } = useSite();

  useEffect(() => {
    const ctx = canvas.current!.getContext("2d")!;
    // Never pure black or white, so the outline shows on both the dark and the light page
    const [low, high] = light ? [14, 214] : [26, 252];
    let raf = 0;
    let gone = false;

    const start = async () => {
      const mesh: Mesh = await fetch("/portrait.json").then((r) => r.json());
      if (gone) return;
      const { points, triangles: t } = mesh;
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.lineJoin = "round";

      // Drawn in front of the visitor in about a second. Switching the light repaints it at once.
      const still = drawn.current || matchMedia("(prefers-reduced-motion: reduce)").matches;
      const batch = still ? t.length : 160;
      let i = 0;
      const frame = () => {
        for (const end = Math.min(t.length, i + batch); i < end; i += 4) {
          const tone = low + (high - low) * (t[i + 3] / 99) ** 1.12;
          ctx.fillStyle = ctx.strokeStyle = `rgb(${tone} ${tone} ${tone})`;
          ctx.beginPath();
          for (let k = 0; k < 3; k++) ctx.lineTo(points[t[i + k] * 2], points[t[i + k] * 2 + 1]);
          ctx.closePath();
          ctx.fill();
          // Closes the hairline gaps between neighbours
          ctx.stroke();
        }
        if (i < t.length) raf = requestAnimationFrame(frame);
        else drawn.current = true;
      };
      frame();
    };
    start().catch(() => {});
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
    };
  }, [light]);

  return (
    <canvas
      ref={canvas}
      width={W * SCALE}
      height={H * SCALE}
      role="img"
      aria-label={label}
      className="w-full lg:h-full"
    />
  );
}
