"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface Item {
  slug: string;
  title: string;
  image: string;
  media: ReactNode;
  text: ReactNode;
}

// How far aside, how large and how visible a window is, by its distance from the front one.
const places = [
  { x: 0, scale: 1, opacity: 1 },
  { x: 46, scale: 0.8, opacity: 0.55 },
  { x: 76, scale: 0.64, opacity: 0.25 },
  { x: 90, scale: 0.5, opacity: 0 },
];

/** Projects as windows on a desktop: one in front, its neighbours peek out from behind it. */
export default function ProjectCarousel({ heading, items }: { heading: string; items: Item[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const panned = useRef(false);
  const still = useReducedMotion();
  const [at, setAt] = useState(0);
  const count = items.length;
  const move = (by: number) => setAt((n) => (n + by + count) % count);

  // Only the video in front plays. ProjectVideo leaves the ones in inert windows alone.
  useEffect(() => {
    stage.current?.querySelectorAll("video").forEach((video) => {
      if (video.closest("[inert]") || still) video.pause();
      else video.play().catch(() => {});
    });
  }, [at, still]);

  return (
    <section
      aria-label={heading}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      style={
        {
          "--w": "min(86vw, 62rem, max(32rem, (100dvh - 27rem) * 1.7))",
        } as CSSProperties
      }
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-5 px-6">
        <h1 className="font-display text-4xl font-bold text-white md:text-5xl">{heading}</h1>
        <div className="flex gap-2.5 max-md:hidden">
          {items.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              aria-label={item.title}
              aria-current={i === at}
              title={item.title}
              onClick={() => setAt(i)}
              className={`cursor-pointer py-2 transition-opacity ${i === at ? "" : "opacity-70 hover:opacity-100"}`}
            >
              <Image
                src={item.image}
                alt=""
                width={96}
                height={54}
                className="aspect-video w-16 rounded-[3px] object-cover object-top"
              />
              <span
                className={`mt-1.5 block h-0.5 ${i === at ? "bg-primary" : "bg-transparent"}`}
              />
            </button>
          ))}
        </div>
      </div>

      <motion.div
        ref={stage}
        onPointerDownCapture={() => (panned.current = false)}
        onPanStart={() => (panned.current = true)}
        onPanEnd={(_, { offset }) => {
          if (Math.abs(offset.x) > 50 && Math.abs(offset.x) > Math.abs(offset.y))
            move(offset.x < 0 ? 1 : -1);
        }}
        className="relative mt-6 h-[calc(var(--w)*0.5625+2.4rem)] touch-pan-y overflow-x-clip md:mt-8"
      >
        {items.map((item, i) => {
          // Shortest way around, so there is always a window on both sides
          let away = (i - at + count) % count;
          if (away > count / 2) away -= count;
          const place = places[Math.min(Math.abs(away), places.length - 1)];
          return (
            <motion.div
              key={item.slug}
              initial={false}
              animate={{
                x: `${-50 + Math.sign(away) * place.x}%`,
                scale: place.scale,
                opacity: place.opacity ? 1 : 0,
              }}
              transition={still ? { duration: 0 } : { type: "spring", stiffness: 210, damping: 28 }}
              onClick={away ? () => setAt(i) : undefined}
              style={{ zIndex: 10 - Math.abs(away) }}
              className={`absolute top-0 left-1/2 w-(--w) rounded-xl bg-(--bg) ${away ? "cursor-pointer" : ""} ${place.opacity ? "" : "pointer-events-none"}`}
            >
              {/* Dimmed over a solid background, so the windows do not show through each other */}
              <div
                inert={away !== 0}
                className="transition-opacity duration-300"
                style={{ opacity: place.opacity }}
                // Dragging with a mouse turns the carousel, it must not drag the picture or open it
                onDragStart={(e) => e.preventDefault()}
                onClickCapture={(e) => {
                  if (!panned.current) return;
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                {item.media}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Small screens: the neighbours by name instead of tiny pictures */}
      <div className="mx-auto mt-4 grid w-(--w) grid-cols-[1fr_auto_1fr] items-center gap-4 text-sm text-neutral-400 md:hidden">
        <button
          type="button"
          onClick={() => move(-1)}
          className="min-h-11 cursor-pointer text-left"
        >
          {items[(at - 1 + count) % count].title}
        </button>
        <span className="text-white">
          {at + 1} / {count}
        </span>
        <button
          type="button"
          onClick={() => move(1)}
          className="min-h-11 cursor-pointer text-right"
        >
          {items[(at + 1) % count].title}
        </button>
      </div>

      {/* All texts share one cell, so the page does not jump when they change */}
      <div className="mx-auto mt-4 grid w-(--w) md:mt-7">
        {items.map((item, i) => (
          <div
            key={item.slug}
            inert={i !== at}
            className={`transition-opacity duration-300 [grid-area:1/1] ${i === at ? "" : "invisible opacity-0"}`}
          >
            {item.text}
          </div>
        ))}
      </div>
    </section>
  );
}
