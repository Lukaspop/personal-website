"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n";

/** The timeline: the year stays on screen and rolls over as the steps scroll by. */
export default function Story({ items }: { items: Dictionary["about"]["timeline"] }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && setActive(Number((entry.target as HTMLElement).dataset.i))
        ),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    list.current?.querySelectorAll("li").forEach((li) => observer.observe(li));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-6 lg:mt-10 lg:grid lg:grid-cols-2 lg:gap-16">
      {/* Small screens: the year stays at the top, below the header when the header is shown */}
      <div
        aria-hidden
        className="sticky top-0 z-10 bg-(--bg) pt-5 transition-[top] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none max-lg:in-[html:has(header[data-state=shown])]:top-20 lg:top-[calc(50vh-7rem)] lg:self-start lg:bg-transparent lg:pt-0"
      >
        <p className="font-display flex text-[clamp(4rem,min(27vw,20svh),8rem)] leading-none font-extrabold text-white tabular-nums lg:text-[11rem]">
          {[...items[active].year].map((digit, i) => (
            <span key={i} className="block h-[1em] w-[0.66em] overflow-hidden text-center">
              <span
                className="block transition-transform duration-500 motion-reduce:transition-none"
                style={{ transform: `translateY(-${Number(digit) * 10}%)` }}
              >
                {[..."0123456789"].map((d) => (
                  <span key={d} className="block h-[1em]">
                    {d}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </p>
        <span className="mt-4 block h-0.5 bg-white/15 lg:mt-8">
          <span
            className="bg-primary block h-full origin-left transition-transform duration-500"
            style={{ transform: `scaleX(${(active + 1) / items.length})` }}
          />
        </span>
      </div>

      <ol ref={list} className="max-lg:pt-6">
        {items.map((item, i) => (
          <li
            key={item.title}
            data-i={i}
            className={`py-10 transition-opacity duration-300 lg:flex lg:min-h-[55vh] lg:flex-col lg:justify-center lg:py-8 ${
              i === active ? "" : "opacity-45"
            }`}
          >
            <span className="sr-only">{item.year}</span>
            <h3 className="mt-1 text-2xl font-semibold text-white md:text-3xl">{item.title}</h3>
            <p className="mt-3 max-w-xl text-neutral-300">{item.description}</p>
            {item.image && (
              <Image
                src={item.image}
                alt=""
                width={480}
                height={270}
                className="mt-6 aspect-video w-full max-w-md object-cover object-top max-lg:rounded-xl max-lg:border max-lg:border-white/15"
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
