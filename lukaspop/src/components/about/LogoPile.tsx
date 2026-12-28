"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
// One by one: the package index would bring all of its icons, 9 MB, into the page.
import CapacitorOriginal from "devicons-react/icons/CapacitorOriginal";
import CsharpOriginal from "devicons-react/icons/CsharpOriginal";
import DockerOriginal from "devicons-react/icons/DockerOriginal";
import FigmaOriginal from "devicons-react/icons/FigmaOriginal";
import FirebaseOriginal from "devicons-react/icons/FirebaseOriginal";
import GitlabOriginal from "devicons-react/icons/GitlabOriginal";
import GraphqlPlain from "devicons-react/icons/GraphqlPlain";
import JavascriptOriginal from "devicons-react/icons/JavascriptOriginal";
import NextjsOriginal from "devicons-react/icons/NextjsOriginal";
import NodejsOriginal from "devicons-react/icons/NodejsOriginal";
import PhpOriginal from "devicons-react/icons/PhpOriginal";
import PostgresqlOriginal from "devicons-react/icons/PostgresqlOriginal";
import PythonOriginal from "devicons-react/icons/PythonOriginal";
import RabbitmqOriginal from "devicons-react/icons/RabbitmqOriginal";
import ReactOriginal from "devicons-react/icons/ReactOriginal";
import SymfonyOriginal from "devicons-react/icons/SymfonyOriginal";
import TailwindcssOriginal from "devicons-react/icons/TailwindcssOriginal";
import ThreejsOriginal from "devicons-react/icons/ThreejsOriginal";
import TypescriptOriginal from "devicons-react/icons/TypescriptOriginal";
import WordpressOriginal from "devicons-react/icons/WordpressOriginal";
import ClaudeIcon from "@/components/about/ClaudeIcon";
import { makeBody, step, transform, type Body } from "@/lib/physics";
import { nbsp } from "@/lib/typography";
import type { Dictionary } from "@/i18n";

type Logo = {
  name: keyof Dictionary["about"]["uses"];
  icon: ComponentType<{ size?: string | number }>;
  /** The bigger, the more often I use it. */
  size: 1 | 2 | 3;
  /** Dark logo, inverted on the dark site. */
  dark?: boolean;
};

const logos: Logo[] = [
  { name: "React", icon: ReactOriginal, size: 3 },
  { name: "Next.js", icon: NextjsOriginal, size: 3, dark: true },
  { name: "TypeScript", icon: TypescriptOriginal, size: 3 },
  { name: "PHP", icon: PhpOriginal, size: 3 },
  { name: "Symfony", icon: SymfonyOriginal, size: 3, dark: true },
  { name: "GraphQL", icon: GraphqlPlain, size: 3 },
  { name: "PostgreSQL", icon: PostgresqlOriginal, size: 3 },
  { name: "Claude Code", icon: ClaudeIcon, size: 3 },
  { name: "Tailwind", icon: TailwindcssOriginal, size: 2 },
  { name: "JavaScript", icon: JavascriptOriginal, size: 2 },
  { name: "Docker", icon: DockerOriginal, size: 2 },
  { name: "Figma", icon: FigmaOriginal, size: 2 },
  { name: "GitLab CI/CD", icon: GitlabOriginal, size: 2 },
  { name: "WordPress", icon: WordpressOriginal, size: 2, dark: true },
  { name: "Three.js", icon: ThreejsOriginal, size: 1, dark: true },
  { name: "Node.js", icon: NodejsOriginal, size: 1 },
  { name: "C#", icon: CsharpOriginal, size: 1 },
  { name: "Python", icon: PythonOriginal, size: 1 },
  { name: "RabbitMQ", icon: RabbitmqOriginal, size: 1 },
  { name: "Capacitor", icon: CapacitorOriginal, size: 1 },
  { name: "Firebase", icon: FirebaseOriginal, size: 1 },
];

const more =
  "HTML, CSS, SCSS, REST API, Swagger, Doctrine, Prisma, SQL, .NET, XML, PHPUnit, Git, Google Analytics, Google Tag Manager";

export default function LogoPile({ t }: { t: Dictionary["about"] }) {
  const box = useRef<HTMLDivElement>(null);
  const [name, setName] = useState<Logo["name"] | null>(null);

  useEffect(() => {
    const root = box.current;
    if (!root) return;
    const nodes = [...root.querySelectorAll<HTMLElement>("button")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let bodies: Body[] = [];
    let held: Body | null = null;
    let raf = 0;
    let last = 0;
    let quiet = 0;
    let visible = false;

    const draw = () =>
      nodes.forEach((node, i) => {
        node.style.transform = transform(bodies[i], bodies[i].hw, bodies[i].hh);
      });
    const frame = (now: number) => {
      step(bodies, root.clientWidth, root.clientHeight, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      draw();
      // Stop once the pile has settled, a touch starts it again
      const moving = bodies.some((b) => Math.hypot(b.vx, b.vy) > 14 || Math.abs(b.va) > 0.2);
      quiet = held || moving ? 0 : quiet + 1;
      if (quiet < 40) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      cancelAnimationFrame(raf);
      last = 0;
      quiet = 0;
      if (visible && !still) raf = requestAnimationFrame(frame);
    };
    const drop = () => {
      const w = root.clientWidth;
      const h = root.clientHeight;
      const unit = w < 600 ? 17 : 30;
      bodies = nodes.map((node, i) => {
        const half = (unit * (logos[i].size + 1)) / 2;
        node.style.width = node.style.height = `${half * 2}px`;
        // Even spread instead of chance, so the pile looks alike every time
        const x = half + ((i * 0.381966) % 1) * (w - half * 2);
        const body = makeBody(x, half + (i / nodes.length) * h * 0.6, half, half);
        body.va = ((i % 5) - 2) * 1.2;
        return body;
      });
      if (still) for (let i = 0; i < 240; i++) step(bodies, w, h, 1 / 60);
      draw();
      wake();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        wake();
      },
      { threshold: 0.3 }
    );

    const point = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const down = (e: PointerEvent) => {
      const i = nodes.indexOf((e.target as HTMLElement).closest("button")!);
      if (i < 0) return;
      setName(logos[i].name);
      if (still) return;
      held = bodies[i];
      held.target = point(e);
      wake();
    };
    const move = (e: PointerEvent) => {
      if (held) held.target = point(e);
    };
    const up = () => {
      if (held) held.target = null;
      held = null;
    };

    let width = 0;
    const resize = new ResizeObserver(() => {
      if (root.clientWidth === width) return;
      width = root.clientWidth;
      drop();
    });
    resize.observe(root);
    observer.observe(root);
    root.addEventListener("pointerdown", down);
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      resize.disconnect();
      root.removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div>
      <div aria-live="polite" className="min-h-21">
        {name && (
          <>
            <p className="text-xl font-semibold text-white md:text-2xl">{name}</p>
            <p className="mt-1 text-neutral-300">{nbsp(t.uses[name])}</p>
          </>
        )}
      </div>
      <div ref={box} className="relative h-80 overflow-hidden border-b border-white/30 md:h-110">
        {logos.map(({ name, icon: Icon, dark }) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            onFocus={() => setName(name)}
            onPointerEnter={() => setName(name)}
            className={`absolute top-0 left-0 cursor-grab touch-pan-y p-1 text-white -outline-offset-3! select-none active:cursor-grabbing [&_*]:pointer-events-none [&_svg]:h-full! [&_svg]:w-full! [&>*]:h-full [&>*]:w-full ${dark ? "logo-dark" : ""}`}
          >
            <Icon size={48} />
          </button>
        ))}
      </div>
      <p className="mt-5 text-neutral-400">
        {t.moreTech}: {more}.
      </p>
    </div>
  );
}
