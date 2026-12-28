"use client";

import { useState } from "react";

/** One explanation for everybody and one for developers. */
export default function TwoLevels({
  plain,
  technical,
  labels,
}: {
  plain: string;
  technical: string;
  labels: { plain: string; technical: string };
}) {
  const [level, setLevel] = useState<"plain" | "technical">("plain");
  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-x-10">
      <div className="flex flex-wrap gap-x-8 gap-y-1 lg:col-span-4 lg:flex-col lg:items-start">
        {(["plain", "technical"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={level === key}
            onClick={() => setLevel(key)}
            className="aria-pressed:decoration-primary cursor-pointer py-2 text-lg text-neutral-400 underline decoration-transparent decoration-2 underline-offset-8 transition-colors hover:text-white aria-pressed:text-white"
          >
            {labels[key]}
          </button>
        ))}
      </div>
      {/* Both texts share one cell, so switching does not move the page */}
      <div className="mt-5 grid lg:col-span-8 lg:mt-0">
        {(["plain", "technical"] as const).map((key) => (
          <p
            key={key}
            className={`text-xl leading-relaxed text-neutral-200 transition-opacity duration-300 [grid-area:1/1] md:text-3xl md:leading-snug ${
              level === key ? "" : "invisible opacity-0"
            }`}
          >
            {key === "plain" ? plain : technical}
          </p>
        ))}
      </div>
    </div>
  );
}
