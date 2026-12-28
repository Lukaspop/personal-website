"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import Disco from "@/components/secrets/Disco";
import { nextAccent } from "@/lib/site";
import type { Dictionary } from "@/i18n";

type Texts = Dictionary["secrets"];
type Secret = keyof Texts;
const EVENT = "secret";

/** Starts a secret from a text on the page */
export const runSecret = (secret: Secret) =>
  dispatchEvent(new CustomEvent(EVENT, { detail: secret }));

/** Words typed anywhere on the site. Beer is mentioned at its game, see BeerHint. */
export default function Secrets({ t }: { t: Texts }) {
  const still = useReducedMotion();
  const [party, setParty] = useState(false);
  const endParty = useCallback(() => setParty(false), []);
  const [show, setShow] = useState<number | null>(null);

  useEffect(() => {
    const start = (secret: Secret) => {
      if (secret === "disco") {
        if (still) nextAccent();
        else setParty((on) => !on);
      } else setShow(Date.now());
    };
    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key.length !== 1 || (e.target as HTMLElement).matches("input, textarea")) return;
      typed = (typed + e.key.toLowerCase()).slice(-12);
      const secret = (Object.keys(t) as Secret[]).find((key) => typed.endsWith(t[key].word));
      if (!secret) return;
      typed = "";
      start(secret);
    };
    const onEvent = (e: Event) => start((e as CustomEvent<Secret>).detail);
    addEventListener("keydown", onKey);
    addEventListener(EVENT, onEvent);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener(EVENT, onEvent);
    };
  }, [t, still]);

  if (party) return <Disco onEnd={endParty} />;
  if (!show || still) return null;
  return (
    <motion.svg
      key={show}
      aria-hidden
      width="120"
      height="140"
      viewBox="0 0 120 140"
      className="pointer-events-none fixed top-0 left-0 z-50"
      initial={{ x: "-20vw", y: "75vh", rotate: -20 }}
      animate={{ x: "110vw", y: ["75vh", "18vh", "80vh"], rotate: 700 }}
      transition={{
        duration: 1.7,
        ease: "linear",
        y: { duration: 1.7, ease: ["easeOut", "easeIn"] },
      }}
      onAnimationComplete={() => setShow(null)}
    >
      <path
        d="M84 48h14c10 0 14 6 14 16v22c0 10-4 16-14 16H84"
        fill="none"
        stroke="#e5e5e5"
        strokeWidth="9"
      />
      <path d="M14 30h72l-5 100H19z" fill="#f5a623" stroke="#e5e5e5" strokeWidth="5" />
      <path
        d="M34 50v62M50 50v62M66 50v62"
        stroke="#ffd27a"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M8 34c-4-14 10-22 20-16 6-14 28-14 33-1 12-6 28 2 27 16-2 10-14 11-20 6-8 8-20 8-27 1-9 7-29 6-33-6z"
        fill="#fff"
      />
    </motion.svg>
  );
}

/** Mentions the word for the game. The word is a button too, so it works on a phone. */
export function BeerHint({ t }: { t: Texts["beer"] }) {
  const [before, after] = t.hint.split("{word}");
  return (
    <p className="text-neutral-400">
      {before}
      <button
        type="button"
        onClick={() => runSecret("beer")}
        className="cursor-pointer font-medium text-white"
      >
        {t.word}
      </button>
      {after}
    </p>
  );
}
