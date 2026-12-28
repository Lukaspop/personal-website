"use client";

import { Pencil, Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Locale } from "@/lib/routes";
import { nbsp } from "@/lib/typography";
import type { Dictionary } from "@/i18n";

const COLUMNS = 5;
const ROWS = 4;
/** Always the same "random" number for a corner or a triangle, so the server and the browser agree */
const noise = (n: number) => ((n * 7919 + 104729) % 97) / 97;
const corner = (x: number, y: number) => {
  const n = y * (COLUMNS + 1) + x;
  const inside = (i: number, max: number) => i > 0 && i < max;
  return [
    (x + (inside(x, COLUMNS) ? noise(n) * 0.7 - 0.35 : 0)) * 20,
    (y + (inside(y, ROWS) ? noise(n + 31) * 0.7 - 0.35 : 0)) * 20,
  ].map((v) => v.toFixed(1));
};
const triangles = Array.from({ length: COLUMNS * ROWS }, (_, i) => {
  const [x, y] = [i % COLUMNS, Math.floor(i / COLUMNS)];
  const [a, b, c, d] = [corner(x, y), corner(x + 1, y), corner(x, y + 1), corner(x + 1, y + 1)];
  return [
    [a, b, c],
    [b, d, c],
  ];
}).flat();

/** The shared look of the examples: quiet gray triangles like in the hero, content on top and bottom. */
function Example({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-72">
      <svg
        aria-hidden
        viewBox={`0 0 ${COLUMNS * 20} ${ROWS * 20}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full fill-current text-white"
      >
        {triangles.map((points, i) => (
          <polygon key={i} points={points.join(" ")} opacity={0.05 + noise(i * 13) * 0.07} />
        ))}
      </svg>
      <div className="@container relative flex h-full flex-col justify-between p-6">{children}</div>
    </div>
  );
}

const big = "font-display text-primary leading-tight font-bold";

/** The accent color stays on the key words only. */
export default function ServiceExamples({
  t,
  locale,
}: {
  t: Pick<Dictionary["home"], "services" | "demo">;
  locale: Locale;
}) {
  const { services, demo } = t;
  const [hours, setHours] = useState(5);
  const [company, setCompany] = useState(demo.company);

  const examples: ReactNode[] = [
    <Example key="web">
      <p aria-hidden className="flex gap-5 text-sm text-neutral-300">
        {demo.menu.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </p>
      <label className="group block cursor-text">
        <span className="text-white">{demo.companyLabel}</span>
        {/* The longer the name, the smaller the letters */}
        <span className="border-primary mt-1 flex items-center gap-3 border-b-2 pb-1 group-focus-within:border-white group-hover:border-white">
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            onFocus={(e) => e.target.select()}
            placeholder={demo.company}
            maxLength={24}
            autoComplete="off"
            spellCheck={false}
            className={`${big} w-full min-w-0 bg-transparent outline-none! placeholder:text-neutral-500`}
            style={{
              fontSize: `clamp(1rem, ${88 / (Math.max(company.length, 5) * 0.68)}cqw, 3rem)`,
            }}
          />
          <Pencil
            aria-hidden
            size={20}
            className="group-focus-within:text-primary shrink-0 text-white transition-colors"
          />
        </span>
      </label>
    </Example>,

    <Example key="app">
      <div>
        <label htmlFor="hours" className="block leading-snug text-white">
          {demo.question}
        </label>
        <input
          id="hours"
          type="range"
          min={1}
          max={15}
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
          className="accent-primary mt-5 w-full cursor-pointer"
        />
      </div>
      <div>
        <p className="text-white">{demo.perYear.replace("{h}", String(hours))}</p>
        <p className={`${big} text-5xl`}>
          {(hours * 52).toLocaleString(locale)} {demo.hours}
        </p>
      </div>
    </Example>,

    // Finds the company typed into the first example
    <Example key="seo">
      <p className="flex items-center gap-3 border-b border-white/25 pb-3 text-white">
        <Search aria-hidden size={18} className="shrink-0" />
        <span className="truncate">{company || demo.company}</span>
      </p>
      <div>
        <p className="text-primary truncate text-xl font-semibold">{company || demo.company}</p>
        <p className="text-sm text-white">{demo.found}</p>
        {/* The other results */}
        {["w-3/5", "w-2/5"].map((width) => (
          <div key={width} aria-hidden className="mt-4 space-y-2">
            <span className={`block h-2.5 bg-white/20 ${width}`} />
            <span className="block h-1.5 w-4/5 bg-white/10" />
          </div>
        ))}
      </div>
    </Example>,
  ];

  return (
    <div className="mt-10 grid gap-12 md:mt-14 md:grid-cols-3 md:gap-10">
      {services.map((service, i) => (
        <div key={service.title}>
          {examples[i]}
          <h3 className="mt-6 text-white">{nbsp(service.title)}</h3>
          <p className="mt-2 text-neutral-400">{nbsp(service.description)}</p>
        </div>
      ))}
    </div>
  );
}
