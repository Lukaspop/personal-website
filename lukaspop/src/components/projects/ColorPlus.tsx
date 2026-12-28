"use client";

import { accents, setAccent, useSite, type Accent } from "@/lib/site";

// The upper arm of the plus in a 300 × 300 square. The others are the same arm turned around.
const facets = [
  "100,0 155,0 100,52",
  "155,0 158,42 100,52",
  "155,0 200,0 158,42",
  "200,0 200,38 158,42",
  "100,52 158,42 146,100",
  "100,52 146,100 100,100",
  "158,42 200,38 146,100",
  "200,38 200,100 146,100",
];
const shades = [0.95, 0.72, 0.88, 0.62, 1, 0.8, 0.7, 0.9];

const Square = ({ turn }: { turn: number }) =>
  facets.map((points, i) => (
    <polygon key={points} points={points} opacity={shades[(i + turn * 3) % shades.length]} />
  ));

/** The plus from the logo, an arm for every color of the site. The chosen one lights up together with the middle. */
export default function ColorPlus({ names }: { names: Record<Accent, string> }) {
  const { accent } = useSite();

  return (
    <svg viewBox="0 0 300 300" className="mx-auto block w-full max-w-md overflow-visible pb-3">
      <g
        transform="translate(0 100)"
        fill={accents[accent]}
        className="transition-[fill] duration-300"
      >
        <Square turn={4} />
      </g>
      {(Object.keys(accents) as Accent[]).map((name, arm) => (
        <g
          key={name}
          transform={`rotate(${arm * 90} 150 150)`}
          fill={accents[name]}
          role="button"
          tabIndex={0}
          aria-label={names[name]}
          aria-pressed={name === accent}
          onClick={() => setAccent(name)}
          onKeyDown={(e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            e.preventDefault();
            setAccent(name);
          }}
          className={`cursor-pointer outline-offset-2! transition-opacity duration-300 ${
            name === accent ? "" : "opacity-35 hover:opacity-80"
          }`}
        >
          <Square turn={arm} />
        </g>
      ))}
    </svg>
  );
}
