"use client";

import { useEffect, useMemo, useState } from "react";

const MAP = [
  "................",
  "..##....##......",
  "..##....##..#...",
  "............#...",
  "....###.....#...",
  "....###..####...",
  "................",
  ".##....##....##.",
  "................",
];
const W = MAP[0].length;
const H = MAP.length;
const wall = (i: number) => MAP[Math.floor(i / W)][i % W] === "#";
const around = (i: number) => {
  const x = i % W;
  return [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W].filter(
    (n) => n >= 0 && n < W * H && !wall(n)
  );
};

/** Distance of every tile to the player. Computed once and shared by all enemies. */
function field(player: number) {
  const distance = Array<number>(W * H).fill(Infinity);
  distance[player] = 0;
  const queue = [player];
  for (const i of queue)
    for (const n of around(i))
      if (distance[n] === Infinity) {
        distance[n] = distance[i] + 1;
        queue.push(n);
      }
  return distance;
}

const moves: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

const place = (i: number) => ({
  left: `${((i % W) / W) * 100}%`,
  top: `${(Math.floor(i / W) / H) * 100}%`,
  width: `${100 / W}%`,
  height: `${100 / H}%`,
});
const dot = "pointer-events-none absolute p-[1%] transition-all duration-300 ease-linear";

/** How enemies in Hospodský Brawl find the player. */
export default function PathDemo({ labels }: { labels: Record<string, string> }) {
  const [player, setPlayer] = useState(W * 6 + 9);
  const [enemies, setEnemies] = useState([0, 15, W * 8, W * 8 + 15, W * 3 + 1]);
  const [showField, setShowField] = useState(false);
  const distance = useMemo(() => field(player), [player]);

  useEffect(() => {
    const id = setInterval(() => {
      setEnemies((all) => {
        const next = [...all];
        next.forEach((at, i) => {
          if (distance[at] <= 1 && at !== player) return;
          const free = around(at).filter((n) => n !== player && !next.includes(n));
          const best = free.sort((a, b) => distance[a] - distance[b])[0];
          if (best !== undefined && (distance[best] < distance[at] || at === player))
            next[i] = best;
        });
        return next.some((v, i) => v !== all[i]) ? next : all;
      });
    }, 280);
    return () => clearInterval(id);
  }, [distance, player]);

  return (
    <div>
      <div
        role="application"
        aria-label={labels.map}
        tabIndex={0}
        onKeyDown={(e) => {
          const [dx, dy] = moves[e.key] ?? [0, 0];
          if (!dx && !dy) return;
          e.preventDefault();
          const to = player + dx + dy * W;
          if (around(player).includes(to)) setPlayer(to);
        }}
        className="relative -mx-6 grid touch-manipulation sm:mx-0"
        style={{ gridTemplateColumns: `repeat(${W}, 1fr)`, aspectRatio: `${W} / ${H}` }}
      >
        {Array.from({ length: W * H }, (_, i) =>
          wall(i) ? (
            <span key={i} className="bg-[#5a3a22]" />
          ) : (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              aria-label={labels.stand}
              onClick={() => setPlayer(i)}
              className="cursor-pointer border border-[#040404]/40 text-[9px] text-[#fafafa]/85 hover:brightness-150 md:text-sm"
              style={{
                backgroundColor: showField
                  ? `color-mix(in oklab, var(--color-primary) ${Math.max(10, 62 - distance[i] * 3)}%, #0b0b0b)`
                  : "#1b1b1b",
              }}
            >
              {showField ? distance[i] : ""}
            </button>
          )
        )}
        <span className={dot} style={place(player)}>
          <span className="block h-full w-full rounded-full bg-[#fafafa]" />
        </span>
        {enemies.map((enemy, i) => (
          <span key={i} className={dot} style={place(enemy)}>
            <span className="block h-full w-full rounded-full bg-amber-500" />
          </span>
        ))}
      </div>
      <button
        type="button"
        aria-pressed={showField}
        onClick={() => setShowField(!showField)}
        className="text-link mt-4 cursor-pointer"
      >
        {showField ? labels.hide : labels.show}
      </button>
    </div>
  );
}
