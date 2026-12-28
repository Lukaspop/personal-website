import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/layout/ContactSection";
import LetterDemo from "@/components/projects/demos/LetterDemo";
import PathDemo from "@/components/projects/demos/PathDemo";
import JsonLd from "@/components/layout/JsonLd";
import ColorPlus from "@/components/projects/ColorPlus";
import MacWindow from "@/components/projects/MacWindow";
import PageWrapper from "@/components/layout/PageWrapper";
import ProjectVideo from "@/components/projects/ProjectVideo";
import { BeerHint } from "@/components/secrets/Secrets";
import TwoLevels from "@/components/projects/TwoLevels";
import { getDictionary } from "@/i18n";
import { caseImages, cases } from "@/i18n/cases";
import { projectImage } from "@/i18n/projects";
import { MORPH_TARGET } from "@/lib/head";
import { casePath, caseSlugs, pagePath, type CaseSlug, type Locale } from "@/lib/routes";
import { breadcrumbs, work } from "@/lib/schema";
import { nbsp } from "@/lib/typography";

const body = "mt-4 max-w-2xl text-lg text-neutral-300";

export default function CaseView({ locale, slug }: { locale: Locale; slug: CaseSlug }) {
  const { nav, projects: t, secrets } = getDictionary(locale);
  const find = (s: CaseSlug) => t.items.find((item) => item.slug === s)!;
  const project = find(slug);
  const text = cases[locale][slug];
  const next = caseSlugs[(caseSlugs.indexOf(slug) + 1) % caseSlugs.length];

  return (
    <PageWrapper>
      <JsonLd
        data={[
          breadcrumbs([
            { name: t.title, path: pagePath("projects", locale) },
            { name: project.title, path: casePath(slug, locale) },
          ]),
          work({
            name: project.title,
            description: text.lead,
            path: casePath(slug, locale),
            image: projectImage(project),
            year: project.year,
            keywords: project.skills,
            locale,
          }),
        ]}
      />

      <Link
        href={pagePath("projects", locale)}
        className="mt-6 inline-block py-2 text-neutral-400 transition-colors hover:text-white"
      >
        {t.back}
      </Link>
      <div className="mt-4 items-end justify-between gap-12 lg:flex">
        <h1 className="font-display text-5xl leading-none font-bold text-white md:text-8xl">
          {project.title}
        </h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-neutral-200 lg:mt-0 lg:max-w-sm">
          {nbsp(text.lead)}
        </p>
      </div>

      <div
        id={MORPH_TARGET}
        className="mt-10 md:mt-14"
        style={{ viewTransitionName: MORPH_TARGET }}
      >
        {project.video ? (
          <ProjectVideo
            title={project.title}
            src={project.video}
            label={project.imageAlt}
            playLabel={`${t.playVideo}: ${project.title}`}
            pauseLabel={`${t.pauseVideo}: ${project.title}`}
          />
        ) : (
          <MacWindow title={project.title}>
            <Image
              src={projectImage(project)}
              alt={project.imageAlt}
              width={1280}
              height={720}
              sizes="(min-width: 1280px) 1232px, 100vw"
              preload
              className="aspect-video w-full object-cover object-top"
            />
          </MacWindow>
        )}
      </div>

      <dl className="mt-8 grid gap-6 text-lg sm:grid-cols-3">
        {[
          [t.year, project.year],
          [t.role, text.role],
          [t.tech, project.skills.join(", ")],
        ].map(([name, value]) => (
          <div key={name}>
            <dt className="text-base text-neutral-400">{name}</dt>
            <dd className="mt-1 text-white">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="pt-16 md:pt-28">
        <TwoLevels
          plain={nbsp(text.plain)}
          technical={nbsp(text.technical)}
          labels={{ plain: t.plain, technical: t.technical }}
        />
      </section>

      {text.demo && (
        <section className="grid gap-10 pt-16 md:pt-28 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <h2>{text.demo.title}</h2>
            <p className={body}>{nbsp(text.demo.text)}</p>
            <p className={body}>{nbsp(text.demo.hint)}</p>
          </div>
          {slug === "hospodsky-brawl" ? (
            <PathDemo labels={text.demo.labels} />
          ) : (
            <LetterDemo labels={text.demo.labels} locale={locale} />
          )}
        </section>
      )}

      {/* Pictures take turns on the left and on the right, a section without one is only text */}
      <section className="space-y-20 pt-20 md:space-y-32 md:pt-32">
        {text.sections.map(({ title, text: about, image }, i) => {
          const heading = <h2 className="text-2xl md:text-4xl">{title}</h2>;
          const words = "text-lg leading-relaxed text-neutral-200 md:text-xl md:leading-relaxed";
          if (!image)
            return (
              <div key={title} className="lg:grid lg:grid-cols-12 lg:gap-x-10">
                <div className="lg:col-span-4">{heading}</div>
                <p className={`mt-3 lg:col-span-8 lg:mt-0 lg:text-2xl ${words}`}>{nbsp(about)}</p>
              </div>
            );
          const left = text.sections.slice(0, i).filter((s) => s.image).length % 2 === 0;
          return (
            <div key={title} className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-16">
              <div className={`lg:col-span-5 ${left ? "lg:order-2" : ""}`}>
                {heading}
                <p className={`mt-3 md:mt-5 ${words}`}>{nbsp(about)}</p>
              </div>
              <figure className="mt-6 md:mt-8 lg:col-span-7 lg:mt-0">
                {image.name === "barevne-plus" ? (
                  <ColorPlus names={nav.colors} />
                ) : (
                  <Image
                    src={`/private-images/cases/${image.name}.webp`}
                    alt={image.caption}
                    width={caseImages[image.name][0]}
                    height={caseImages[image.name][1]}
                    sizes="(min-width: 1024px) 700px, 100vw"
                    className={`w-full rounded-xl border border-white/15 ${
                      image.name === "pixel-dread-bloky" ? "in-data-[theme=light]:invert" : ""
                    }`}
                  />
                )}
                <figcaption
                  className={`mt-3 text-neutral-400 ${image.name === "barevne-plus" ? "text-center" : ""}`}
                >
                  {nbsp(image.caption)}
                </figcaption>
              </figure>
            </div>
          );
        })}
      </section>

      {slug === "hospodsky-brawl" && (
        <div className="pt-16 md:pt-24">
          <BeerHint t={secrets.beer} />
        </div>
      )}

      <section className="pt-24 md:pt-40">
        <Link
          href={casePath(next, locale)}
          className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
        >
          <span>
            <span className="text-lg text-neutral-400">{t.next}</span>
            <span className="font-display group-hover:text-primary mt-2 block text-4xl leading-tight font-bold text-white transition-colors md:text-7xl">
              {find(next).title}
            </span>
          </span>
          <MacWindow title={find(next).title}>
            <Image
              src={projectImage(find(next))}
              alt=""
              width={1280}
              height={720}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="aspect-video w-full object-cover object-top"
            />
          </MacWindow>
        </Link>
      </section>

      <ContactSection locale={locale} />
    </PageWrapper>
  );
}
