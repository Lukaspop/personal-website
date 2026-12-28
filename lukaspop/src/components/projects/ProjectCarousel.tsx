"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  wrap,
  type MotionValue,
} from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

interface Item {
  slug: string;
  title: string;
  image: string;
  media: ReactNode;
  text: ReactNode;
}

// How far aside, how large and how visible a window is, by its distance from the front one.
const places = [
  { x: 0, scale: 1, opacity: 1 },
  { x: 46, scale: 0.8, opacity: 0.55 },
  { x: 76, scale: 0.64, opacity: 0.25 },
  { x: 90, scale: 0.5, opacity: 0 },
];

const steps = places.map((_, i) => i);

interface WindowProps {
  position: MotionValue<number>;
  index: number;
  count: number;
  front: boolean;
  onPick: () => void;
  children: ReactNode;
}

function CarouselWindow({ position, index, count, front, onPick, children }: WindowProps) {
  // Shortest way around, so there is always a window on both sides
  const away = useTransform(position, (p) => wrap(-count / 2, count / 2, index - p));
  const distance = useTransform(away, Math.abs);
  const aside = useTransform(
    distance,
    steps,
    places.map((place) => place.x)
  );
  const x = useTransform(() => `${-50 + Math.sign(away.get()) * aside.get()}%`);
  const scale = useTransform(
    distance,
    steps,
    places.map((place) => place.scale)
  );
  const dim = useTransform(
    distance,
    steps,
    places.map((place) => place.opacity)
  );
  const opacity = useTransform(distance, [2, 3], [1, 0]);
  const zIndex = useTransform(distance, (d) => 10 - Math.round(d));
  const pointerEvents = useTransform(distance, (d) => (d > 2.5 ? "none" : "auto"));

  return (
    <motion.div
      onClick={front ? undefined : onPick}
      style={{ x, scale, opacity, zIndex, pointerEvents }}
      className={`absolute top-0 left-1/2 w-(--w) rounded-xl bg-(--bg) ${front ? "" : "cursor-pointer"}`}
    >
      {/* Dimmed over a solid background, so the windows do not show through each other */}
      <motion.div inert={!front} style={{ opacity: dim }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Projects as windows on a desktop: one in front, its neighbours peek out from behind it. */
export default function ProjectCarousel({
  heading,
  items,
  labels,
}: {
  heading: string;
  items: Item[];
  labels: { previous: string; next: string };
}) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const panned = useRef(false);
  const still = useReducedMotion();
  const count = items.length;
  // The windows follow the position, whole numbers are projects. It keeps growing past the last one.
  const position = useMotionValue(0);
  const goal = useRef(0);
  const [at, setAt] = useState(0);

  const go = (to: number) => {
    goal.current = to;
    setAt(wrap(0, count, to));
    if (still) position.jump(to);
    else animate(position, to, { type: "spring", stiffness: 210, damping: 28 });
  };
  const move = (by: number) => go(goal.current + by);
  const pick = (index: number) =>
    move(wrap(-count / 2, count / 2, index - wrap(0, count, goal.current)));

  // By hand: a mouse, a finger or a trackpad. One project is as far as the next window is aside.
  const drag = (pixels: number) => {
    position.stop();
    position.set(position.get() + pixels / (stage.current!.offsetHeight * 0.77));
    setAt(wrap(0, count, Math.round(position.get())));
  };
  // Even a short move in one direction turns to the next project
  const settle = (carry = 0) => {
    const moved = position.get() - goal.current;
    const nearest = Math.round(position.get() + carry);
    go(nearest === goal.current && Math.abs(moved) > 0.12 ? nearest + Math.sign(moved) : nearest);
  };

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    const focused = document.activeElement;
    const inside = section.current!.contains(focused);
    if (!by || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!inside && focused !== document.body) return;
    e.preventDefault();
    move(by);
    // The window in the back is inert and would lose the focus
    if (inside) {
      const thumb = thumbs.current!.children[wrap(0, count, goal.current)] as HTMLElement;
      (thumb.offsetParent ? thumb : stage.current!).focus({ preventScroll: true });
    }
  });
  const onWheel = useEffectEvent((e: WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return false;
    e.preventDefault();
    drag(e.deltaX);
    return true;
  });
  const onWheelEnd = useEffectEvent(() => settle());

  useEffect(() => {
    const element = stage.current!;
    let end: ReturnType<typeof setTimeout>;
    // React listens to the wheel passively, so it could not stop the browser from going back
    const wheel = (e: WheelEvent) => {
      if (!onWheel(e)) return;
      clearTimeout(end);
      end = setTimeout(onWheelEnd, 120);
    };
    const key = (e: KeyboardEvent) => onKey(e);
    element.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", key);
    return () => {
      clearTimeout(end);
      element.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
    };
  }, []);

  // Only the video in front plays. ProjectVideo leaves the ones in inert windows alone.
  useEffect(() => {
    stage.current?.querySelectorAll("video").forEach((video) => {
      if (video.closest("[inert]") || still) video.pause();
      else video.play().catch(() => {});
    });
  }, [at, still]);

  return (
    <section
      aria-label={heading}
      ref={section}
      style={
        {
          "--w": "min(86vw, 62rem, max(32rem, (100dvh - 27rem) * 1.7))",
        } as CSSProperties
      }
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-5 px-6">
        <h1 className="font-display text-4xl font-bold text-white md:text-5xl">{heading}</h1>
        <div className="-mr-2.5 flex items-center gap-2 max-md:hidden">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={labels.previous}
            title={labels.previous}
            className="flex h-11 w-11 cursor-pointer items-center justify-center text-neutral-400 transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden size={24} />
          </button>
          <div ref={thumbs} className="flex gap-2.5">
            {items.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                aria-label={item.title}
                aria-current={i === at}
                title={item.title}
                onClick={() => pick(i)}
                className={`cursor-pointer py-2 transition-opacity ${i === at ? "" : "opacity-70 hover:opacity-100"}`}
              >
                <Image
                  src={item.image}
                  alt=""
                  width={96}
                  height={54}
                  className="aspect-video w-16 rounded-[3px] object-cover object-top"
                />
                <span
                  className={`mt-1.5 block h-0.5 ${i === at ? "bg-primary" : "bg-transparent"}`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={labels.next}
            title={labels.next}
            className="flex h-11 w-11 cursor-pointer items-center justify-center text-neutral-400 transition-colors hover:text-white"
          >
            <ArrowRight aria-hidden size={24} />
          </button>
        </div>
      </div>

      <motion.div
        ref={stage}
        onPointerDownCapture={() => (panned.current = false)}
        onPanStart={() => (panned.current = true)}
        onPan={(_, { delta }) => drag(-delta.x)}
        onPanEnd={(_, { velocity }) =>
          settle(Math.max(-1, Math.min(1, -velocity.x / stage.current!.offsetHeight / 4)))
        }
        // Dragging with a mouse must not drag the picture, select a text or open the project
        onDragStartCapture={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          // A click from the keyboard has no detail
          if (!panned.current || !e.detail) return;
          e.preventDefault();
          e.stopPropagation();
        }}
        tabIndex={-1}
        className="relative mt-6 h-[calc(var(--w)*0.5625+2.4rem)] touch-pan-y overflow-x-clip outline-none select-none md:mt-8"
      >
        {items.map((item, i) => (
          <CarouselWindow
            key={item.slug}
            position={position}
            index={i}
            count={count}
            front={i === at}
            onPick={() => pick(i)}
          >
            {item.media}
          </CarouselWindow>
        ))}
      </motion.div>

      {/* Small screens: the neighbours by name instead of tiny pictures */}
      <div className="mx-auto mt-4 grid w-(--w) grid-cols-[1fr_auto_1fr] items-center gap-4 text-sm text-neutral-400 md:hidden">
        <button
          type="button"
          onClick={() => move(-1)}
          className="flex min-h-11 cursor-pointer items-center gap-2 text-left"
        >
          <ArrowLeft aria-hidden size={18} className="shrink-0" />
          {items[(at - 1 + count) % count].title}
        </button>
        <span className="text-white">
          {at + 1} / {count}
        </span>
        <button
          type="button"
          onClick={() => move(1)}
          className="flex min-h-11 cursor-pointer items-center justify-end gap-2 text-right"
        >
          {items[(at + 1) % count].title}
          <ArrowRight aria-hidden size={18} className="shrink-0" />
        </button>
      </div>

      {/* All texts share one cell, so the page does not jump when they change */}
      <div className="mx-auto mt-4 grid w-(--w) md:mt-7">
        {items.map((item, i) => (
          <div
            key={item.slug}
            inert={i !== at}
            className={`transition-opacity duration-300 [grid-area:1/1] ${i === at ? "" : "invisible opacity-0"}`}
          >
            {item.text}
          </div>
        ))}
      </div>
    </section>
  );
}
