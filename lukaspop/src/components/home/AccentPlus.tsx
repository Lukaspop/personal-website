"use client";

import { nextAccent } from "@/lib/site";

/** The plus in the big logo, a click changes the color of the whole site. */
export default function AccentPlus({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={nextAccent}
      aria-label={label}
      title={label}
      className="text-primary inline-block cursor-pointer transition-transform duration-500 hover:rotate-90 motion-reduce:transition-none"
    >
      +
    </button>
  );
}
