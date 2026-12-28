import Link from "next/link";
import LogoPile from "@/components/about/LogoPile";
import Portrait from "@/components/about/Portrait";
import Story from "@/components/about/Story";
import ContactSection from "@/components/layout/ContactSection";
import JsonLd from "@/components/layout/JsonLd";
import { getDictionary } from "@/i18n";
import { pagePath, type Locale } from "@/lib/routes";
import { person, profilePage } from "@/lib/schema";
import { nbsp } from "@/lib/typography";

export default function AboutView({ locale }: { locale: Locale }) {
  const { about: t, home } = getDictionary(locale);
  const timeline = t.timeline.map((item) => ({ ...item, description: nbsp(item.description) }));

  return (
    <div className="pb-16 md:pb-24">
      <JsonLd data={[profilePage(pagePath("about", locale), locale)]} />
      <section className="relative overflow-hidden lg:h-dvh lg:min-h-[44rem]">
        <div className="mx-auto max-w-7xl px-6 pt-28 lg:grid lg:h-full lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pt-0">
          <div className="lg:col-start-2">
            <h1 className="font-display text-5xl leading-[1.15] font-bold text-white md:text-7xl">
              {person.name}
            </h1>
            <p className="mt-3 text-xl text-white md:text-2xl">{home.role}</p>
            <p className="mt-6 max-w-lg text-lg text-neutral-300">{nbsp(t.text)}</p>
            <p className="mt-8 flex gap-8 text-lg">
              <a href="#contact" className="text-link">
                {home.contactCta}
              </a>
              <Link href={pagePath("projects", locale)} className="text-link">
                {home.projectsCta}
              </Link>
            </p>
          </div>
        </div>
        <div className="bottom-0 left-0 max-lg:mt-4 max-lg:w-[80vw] max-lg:max-w-md lg:absolute lg:aspect-504/656 lg:h-[min(86dvh,58vw)]">
          <Portrait label={person.name} />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6">
        <section id="logos" className="scroll-mt-24 pt-20 md:pt-32">
          <div className="mb-10 items-end justify-between gap-10 lg:flex">
            <h2>{t.experienceTitle}</h2>
            <p className="max-w-xl text-lg text-neutral-400 max-lg:mt-4 lg:text-right">
              {nbsp(t.experienceText)}
            </p>
          </div>
          <LogoPile t={t} />
        </section>

        <section className="pt-20 md:pt-32">
          <h2>{t.timelineHeading}</h2>
          <Story items={timeline} />
        </section>

        <ContactSection locale={locale} />
      </div>
    </div>
  );
}
