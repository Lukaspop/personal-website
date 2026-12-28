"use client";

import { nextAccent, toggleLight } from "@/lib/site";
import { nbsp } from "@/lib/typography";
import type { Dictionary } from "@/i18n";

/** One sentence that mentions what can be played with. The words in it work too. */
export default function PlayHint({ t }: { t: Dictionary["play"] }) {
  const run: Record<string, (x: number, y: number) => void> = {
    light: toggleLight,
    color: nextAccent,
  };

  return (
    <p
      id="play-hint"
      className="font-display mx-auto max-w-4xl text-center text-2xl leading-snug font-bold text-balance text-neutral-300 md:text-5xl md:leading-tight"
    >
      {/* The text holds the words as [action:word] */}
      {nbsp(t.text)
        .split(/\[(\w+:[^\]]+)\]/)
        .map((part, i) => {
          if (i % 2 === 0) return part;
          const [action, word] = part.split(":");
          return (
            // Not a <button>, browser translation drops the spaces around it
            <span
              key={action}
              role="button"
              tabIndex={0}
              onClick={(e) => run[action](e.clientX, e.clientY)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                run[action](innerWidth / 2, innerHeight / 2);
              }}
              className="decoration-primary cursor-pointer text-white underline decoration-2 underline-offset-4"
            >
              {word}
            </span>
          );
        })}
    </p>
  );
}
