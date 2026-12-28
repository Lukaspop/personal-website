import Link from "next/link";
import AccentPlus from "@/components/home/AccentPlus";
import ContactSection from "@/components/layout/ContactSection";
import PlayHint from "@/components/home/PlayHint";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ServiceExamples from "@/components/home/ServiceExamples";
import WaveField from "@/components/home/WaveField";
import { getDictionary } from "@/i18n";
import { pagePath, type Locale } from "@/lib/routes";
import { nbsp } from "@/lib/typography";

export default function HomeView({ locale }: { locale: Locale }) {
  const { home: t, nav, play } = getDictionary(locale);

  return (
    <>
      {/* svh: with dvh the hero grows while scrolling, as the browser bar on a phone hides */}
      <section className="relative flex min-h-svh items-center justify-center overflow-hidden">
        <WaveField />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-transparent via-65% to-(--bg)" />
        <div className="relative px-6 text-center">
          <h1 className="font-display text-[clamp(3.5rem,11vw,9rem)] leading-none font-bold tracking-[-0.03em] text-white">
            Lukaspop
            <AccentPlus label={nav.changeColor} />
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white md:text-2xl">{t.hero}</p>
          <p className="mt-2 text-lg text-white md:text-2xl">{t.role}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-lg">
            <Link href={pagePath("projects", locale)} className="text-link">
              {t.projectsCta}
            </Link>
            <a href="#contact" className="text-link">
              {t.contactCta}
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pb-16 md:pb-24">
        <section className="pt-16 md:pt-24 lg:grid lg:grid-cols-3 lg:gap-x-10">
          <h2>{t.whoTitle}</h2>
          <div className="lg:col-span-2">
            <p className="mt-5 text-xl leading-relaxed text-neutral-300 md:text-3xl md:leading-snug lg:mt-0">
              {nbsp(t.whoText)}
            </p>
            <p className="mt-6 text-lg">
              <Link href={pagePath("about", locale)} className="text-link">
                {t.moreLink}
              </Link>
            </p>
          </div>
        </section>

        <section className="pt-20 md:pt-32">
          <h2>{t.projectsTitle}</h2>
          <ProjectGrid locale={locale} />
          <p className="mt-16 text-lg md:mt-20 md:text-right">
            <Link href={pagePath("projects", locale)} className="text-link">
              {t.projectsLink}
            </Link>
          </p>
        </section>

        <div className="py-12 pt-32 md:py-24 md:pt-56">
          <PlayHint t={play} />
        </div>

        <section className="pt-20 md:pt-32">
          <h2>{t.servicesTitle}</h2>
          <ServiceExamples t={{ services: t.services, demo: t.demo }} locale={locale} />
        </section>

        <ContactSection locale={locale} />
      </div>
    </>
  );
}
