"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LightCord from "@/components/layout/LightCord";
import { MAIL, pagePath, translatePath, type Locale } from "@/lib/routes";
import { nextAccent, paintTabIcon, save, useSite } from "@/lib/site";
import type { Dictionary } from "@/i18n";

function normalizePath(p: string) {
  if (!p) return "/";
  return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
}

// Two lines that cross into a close icon.
function MenuIcon({ open }: { open: boolean }) {
  const line =
    "absolute left-0 h-0.5 w-6 bg-white transition-transform duration-300 motion-reduce:transition-none";
  return (
    <span aria-hidden className="relative block h-2.5 w-6">
      <span className={`${line} top-0 ${open ? "translate-y-1 rotate-45" : ""}`} />
      <span className={`${line} bottom-0 ${open ? "-translate-y-1 -rotate-45" : ""}`} />
    </span>
  );
}

export default function Navbar({ locale, t }: { locale: Locale; t: Dictionary["nav"] }) {
  const pathname = normalizePath(usePathname());
  const { accent } = useSite();
  const menuRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [header, setHeader] = useState<"top" | "shown" | "hidden">("top");

  useEffect(() => paintTabIcon(accent), [accent]);

  // The header leaves on the way down and comes back on the way up. It also comes for the sentence
  // that points at the cord and the plus (PlayHint).
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 40) setHeader("top");
      else if (Math.abs(y - last) > 6) {
        const hint = document.getElementById("play-hint")?.getBoundingClientRect();
        const hinting = hint && hint.top < innerHeight * 0.8 && hint.bottom > 80;
        setHeader(y > last && !hinting ? "hidden" : "shown");
      } else return;
      last = y;
    };
    // The page may open already scrolled, for example on an anchor
    const start = requestAnimationFrame(() => window.scrollY >= 40 && setHeader("shown"));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(start);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // A small nudge in the tab title for those who switched away.
  useEffect(() => {
    let original = document.title;
    const onChange = () => {
      if (document.hidden) {
        original = document.title;
        document.title = t.awayTitle;
      } else if (document.title === t.awayTitle) document.title = original;
    };
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, [t.awayTitle]);

  const home = pagePath("home", locale);
  const projects = pagePath("projects", locale);
  const hasContact =
    [home, projects, pagePath("about", locale)].includes(pathname) ||
    pathname.startsWith(`${projects}/`);

  const items = [
    { href: home, label: t.home },
    { href: pagePath("about", locale), label: t.about },
    { href: projects, label: t.projects },
    { href: hasContact ? "#contact" : `${home}#contact`, label: t.contact },
  ];

  const openMenu = () => {
    menuRef.current?.showModal();
    // Otherwise the browser picks the first link, which is the logo
    menuRef.current?.focus();
    setOpen(true);
  };
  const closeMenu = () => menuRef.current?.close();

  const logo = (
    <span className="font-display flex items-center text-[22px] leading-none font-bold tracking-[0.01em] text-white">
      <Link href={home} onClick={closeMenu}>
        Lukaspop
      </Link>
      <button
        type="button"
        onClick={nextAccent}
        aria-label={t.changeColor}
        title={t.changeColor}
        className="text-primary -my-3 cursor-pointer py-3 pr-3 transition-transform duration-300 hover:rotate-90 motion-reduce:transition-none"
        style={{ transformOrigin: "calc(50% - 0.375rem) 50%" }}
      >
        +
      </button>
    </span>
  );

  const links = items.map((item) => {
    const active = pathname === item.href;
    return (
      <Link
        key={item.label}
        href={item.href}
        onClick={closeMenu}
        aria-current={active ? "page" : undefined}
        className={`transition-colors ${active ? "text-white" : "text-neutral-400 hover:text-white"}`}
      >
        {item.label}
      </Link>
    );
  });

  // A plain link: the other language has its own root layout and src/proxy.ts reads the cookie.
  const other = locale === "cs" ? "en" : "cs";
  const languageLink = (
    <a
      href={translatePath(pathname, other)}
      hrefLang={other}
      onClick={() => save("lang", other)}
      aria-label={t.switchLanguage}
      className="text-neutral-400 transition-colors hover:text-white"
    >
      {other.toUpperCase()}
    </a>
  );

  const bar = "relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6";
  const toggle = "-mr-2.5 flex h-11 w-11 cursor-pointer items-center justify-center";

  return (
    <header
      data-state={header}
      className={`fixed inset-x-0 top-0 z-20 transition-[translate,background-color] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] has-focus-visible:translate-y-0 motion-reduce:transition-none ${
        header === "hidden" ? "-translate-y-[180%]" : ""
      } ${header === "top" ? "" : "bg-(--bg)"}`}
    >
      <div className={bar}>
        {logo}

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-8 md:flex">
            {links}
            <span className="ml-6">{languageLink}</span>
          </nav>

          <div className="relative h-20 w-11 self-start md:ml-4">
            <LightCord label={t.toggleLight} short={header !== "top"} />
          </div>

          <button
            type="button"
            onClick={openMenu}
            aria-label={t.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`${toggle} md:hidden`}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="mobile-menu"
        tabIndex={-1}
        aria-label={t.menu}
        onClose={() => setOpen(false)}
        className="h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto overscroll-contain bg-(--bg) text-white outline-none open:flex"
      >
        <div className={`${bar} w-full shrink-0`}>
          {logo}

          <button
            type="button"
            onClick={closeMenu}
            aria-label={t.closeMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={toggle}
          >
            <MenuIcon open />
          </button>
        </div>

        <nav className="font-display flex flex-1 flex-col items-start justify-center gap-6 px-6 text-4xl font-bold">
          {links}
        </nav>

        <div className="flex shrink-0 items-center justify-between px-6 py-8">
          <a href={`mailto:${MAIL}`} className="text-neutral-400 hover:text-white">
            {MAIL}
          </a>
          {languageLink}
        </div>
      </dialog>
    </header>
  );
}
