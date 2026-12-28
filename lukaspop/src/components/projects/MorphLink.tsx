"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { MORPH_TARGET } from "@/lib/head";

/** Link to a project page whose picture grows into the picture on that page. */
export default function MorphLink({
  href,
  label,
  className,
  children,
}: {
  href: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const ref = useRef<HTMLAnchorElement>(null);

  const open = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    e.preventDefault();
    ref.current!.style.viewTransitionName = MORPH_TARGET;
    const transition = document.startViewTransition(async () => {
      router.push(href);
      for (let i = 0; i < 60 && !document.getElementById(MORPH_TARGET); i++)
        await new Promise((done) => setTimeout(done, 50));
      if (ref.current) ref.current.style.viewTransitionName = "";
    });
    transition.ready.catch(() => {});
    transition.finished.catch(() => {});
  };

  return (
    <Link ref={ref} href={href} onClick={open} aria-label={label} className={className}>
      {children}
    </Link>
  );
}
