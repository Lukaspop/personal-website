"use client";

import { useState } from "react";

const letters = [..."asdfghjklů"];
const START = "jas dal hůl kdj sfa lkh gsa fjd";

/** The same formula as in the trainer: grows with mistakes, but one mistake does not decide. */
const weight = (misses: number) => 1 + (12 * (misses + 1)) / (misses + 10);

function practiceLine(misses: number[]) {
  const weights = misses.map(weight);
  const total = weights.reduce((a, b) => a + b);
  const pick = () => {
    let rest = Math.random() * total;
    return letters[weights.findIndex((w) => (rest -= w) <= 0)] ?? letters[0];
  };
  return Array.from({ length: 8 }, () => pick() + pick() + pick()).join(" ");
}

/** How Všemi deseti chooses letters for the practice text. */
export default function LetterDemo({
  labels,
  locale,
}: {
  labels: Record<string, string>;
  locale: string;
}) {
  const [misses, setMisses] = useState(() => letters.map(() => 0));
  const [line, setLine] = useState(START);

  const miss = (i: number) => {
    const next = misses.map((m, n) => (n === i ? m + 1 : m));
    setMisses(next);
    setLine(practiceLine(next));
  };
  const reset = () => {
    setMisses(letters.map(() => 0));
    setLine(START);
  };

  return (
    <div>
      <div className="flex h-64 items-end gap-1.5 md:gap-3">
        {letters.map((letter, i) => {
          const value = weight(misses[i]);
          const text = value.toLocaleString(locale, { maximumFractionDigits: 1 });
          return (
            <button
              key={letter}
              type="button"
              onClick={() => miss(i)}
              aria-label={`${letter}, ${labels.weight} ${text}`}
              className="group flex h-full flex-1 cursor-pointer flex-col justify-end text-center"
            >
              <span className="text-sm text-neutral-400 tabular-nums">{text}</span>
              <span
                className={`mt-1 block transition-[height,background-color] duration-500 ${
                  misses[i] ? "bg-primary" : "bg-neutral-600 group-hover:bg-neutral-400"
                }`}
                style={{ height: `${Math.min(value * 11, 80)}%` }}
              />
              <span className="font-display pt-2 text-2xl font-bold text-white md:text-3xl">
                {letter}
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-8 text-neutral-400">{labels.line}</p>
      <p aria-live="polite" className="mt-2 font-mono text-lg break-words text-white md:text-2xl">
        {[...line].map((char, i) => (
          <span key={i} className={misses[letters.indexOf(char)] ? "text-primary" : ""}>
            {char}
          </span>
        ))}
      </p>
      <button type="button" onClick={reset} className="text-link mt-4 cursor-pointer">
        {labels.reset}
      </button>
    </div>
  );
}
