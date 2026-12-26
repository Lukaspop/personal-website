import PageWrapper from "@/components/PageWrapper";
import { Timeline } from "@/components/Timeline/Timeline";
import Image from "next/image";
import TechStack from "@/components/Techstack";
import { getDictionary, type Locale } from "@/i18n";

export default function AboutView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).about;

  return (
    <PageWrapper>
      <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-7xl items-center gap-14 py-16 lg:grid-cols-2">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            {t.title}
          </h1>

          <p className="text-lg leading-relaxed text-neutral-300">{t.intro}</p>

          <p className="leading-relaxed text-neutral-400">{t.text}</p>

          <div className="grid gap-4 pt-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs tracking-wider text-neutral-500 uppercase">{t.focusLabel}</p>

              <p className="mt-2 text-sm leading-relaxed text-neutral-300">{t.focusText}</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs tracking-wider text-neutral-500 uppercase">{t.outsideLabel}</p>

              <p className="mt-2 text-sm leading-relaxed text-neutral-300">{t.outsideText}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute inset-0 scale-110 rounded-full bg-gradient-to-tr from-pink-500/20 via-purple-500/10 to-blue-500/20 blur-3xl" />

            <div className="relative h-[240px] w-[240px] overflow-hidden rounded-full border border-white/10 sm:h-[300px] sm:w-[300px] lg:h-[360px] lg:w-[360px]">
              <Image
                src="/private-images/ImageOfMyself.webp"
                alt={t.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl py-16 md:py-24">
        <div className="mb-10 max-w-2xl md:mb-12">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">{t.experienceTitle}</h2>

          <p className="mt-3 text-neutral-400">{t.experienceText}</p>
        </div>

        <TechStack titles={t.techGroups} />
      </section>

      <Timeline data={t.timeline} heading={t.timelineHeading} subheading={t.timelineSubheading} />
    </PageWrapper>
  );
}
