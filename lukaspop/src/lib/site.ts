import { useSyncExternalStore } from "react";

// The visitor's choices: light and accent color.
export const accents = {
  red: "#FF2455",
  amber: "#FFB02E",
  green: "#4ADE80",
  blue: "#5CC8FF",
} as const;
export type Accent = keyof typeof accents;

const listeners = new Set<() => void>();
const YEAR = 60 * 60 * 24 * 365;
/** Functional cookies, saved only when the visitor picks something. */
export const save = (key: "theme" | "accent" | "lang", value: string) => {
  document.cookie = `${key}=${value}; path=/; max-age=${YEAR}; samesite=lax`;
};
const notify = () => listeners.forEach((listener) => listener());

const snapshot = () => {
  const { theme, accent } = document.documentElement.dataset;
  return `${theme ?? "dark"}|${accent ?? "red"}`;
};

export function useSite() {
  const [theme, accent] = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    snapshot,
    () => "dark|red"
  ).split("|");
  return {
    light: theme === "light",
    accent: (accent in accents ? accent : "red") as Accent,
  };
}

export function setAccent(accent: Accent) {
  document.documentElement.dataset.accent = accent;
  save("accent", accent);
  notify();
}

export function nextAccent() {
  const names = Object.keys(accents) as Accent[];
  const current = document.documentElement.dataset.accent as Accent;
  setAccent(names[(names.indexOf(current) + 1 || 1) % names.length]);
}

/** Switches the light. Where supported, it spreads from the given point like from a lamp. */
export function toggleLight(x: number, y: number) {
  const root = document.documentElement;
  const change = () => {
    const light = root.dataset.theme !== "light";
    if (light) root.dataset.theme = "light";
    else delete root.dataset.theme;
    save("theme", light ? "light" : "dark");
    notify();
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    change();
    return;
  }
  root.dataset.lamp = "";
  const transition = document.startViewTransition(change);
  transition.ready
    .then(() => {
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
      );
    })
    .catch(() => {});
  transition.finished.catch(() => {}).finally(() => delete root.dataset.lamp);
}

/**
 * The browser tab icon in the chosen color. themeScript adds it while the page loads, because
 * Safari reads it only then. Other browsers notice a new element right away.
 */
export function paintTabIcon(accent: Accent) {
  const old = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  const href = `/icons/${accent}.png`;
  if (old?.getAttribute("href") === href) return;
  const link = document.createElement("link");
  link.rel = "icon";
  link.href = href;
  old?.remove();
  document.head.append(link);
}
