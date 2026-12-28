import Link from "next/link";
import { pagePath, type Locale } from "@/lib/routes";
import type { Dictionary } from "@/i18n";

export default function NotFoundView({ locale, t }: { locale: Locale; t: Dictionary["notFound"] }) {
  return (
    <div className="mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-6 pt-28 pb-16">
      <p
        aria-hidden
        className="font-display -ml-[0.04em] text-[min(46vw,38rem,62svh)] leading-[0.8] font-bold tracking-tighter text-white"
      >
        4<span className="text-primary">0</span>4
      </p>
      <div className="mt-10 flex flex-col gap-x-16 gap-y-6 md:mt-14 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white md:text-5xl">{t.title}</h1>
          <p className="mt-4 text-lg text-neutral-300">{t.text}</p>
        </div>
        <Link href={pagePath("home", locale)} className="text-link self-start text-lg md:self-end">
          {t.home}
        </Link>
      </div>
    </div>
  );
}
