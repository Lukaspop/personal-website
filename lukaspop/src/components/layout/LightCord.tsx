"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { toggleLight, useSite } from "@/lib/site";

export default function LightCord({ label, short }: { label: string; short: boolean }) {
  const { light } = useSite();
  const still = useReducedMotion();
  const knob = useRef<HTMLSpanElement>(null);
  const dragged = useRef(false);

  const pull = () => {
    const r = knob.current!.getBoundingClientRect();
    toggleLight(r.left + r.width / 2, r.top + r.height / 2);
  };

  return (
    <motion.div
      // Only the cord itself is clickable, the box around it reaches over the page
      className="pointer-events-none absolute top-0 right-0 origin-top"
      animate={still ? undefined : { rotate: [0, 7, -5, 3, -1.5, 0] }}
      transition={{ delay: 1.2, duration: 3, ease: "easeInOut" }}
    >
      <motion.button
        type="button"
        aria-label={label}
        aria-pressed={light}
        title={label}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        onDragStart={() => (dragged.current = true)}
        onDragEnd={(_, info) => {
          if (info.offset.y > 20) pull();
          // The browser still sends a click after the drag
          setTimeout(() => (dragged.current = false));
        }}
        onClick={() => !dragged.current && pull()}
        whileTap={{ y: still ? 0 : 14 }}
        transition={{ type: "spring", stiffness: 500, damping: 14 }}
        // Over the content it must fit into the header
        className={`group pointer-events-auto relative flex w-11 cursor-grab touch-none flex-col items-center transition-[top] duration-300 active:cursor-grabbing ${short ? "-top-20" : "-top-10"}`}
      >
        <span aria-hidden className="h-32 w-px bg-neutral-400" />
        <span
          aria-hidden
          ref={knob}
          className="bg-primary h-6 w-3 rounded-t-[3px] rounded-b-full transition-transform group-hover:scale-115"
        />
      </motion.button>
    </motion.div>
  );
}
