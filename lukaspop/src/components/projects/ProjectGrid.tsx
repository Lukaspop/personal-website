import ProjectLinks from "@/components/projects/ProjectLinks";
import ProjectMedia from "@/components/projects/ProjectMedia";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/lib/routes";
import { nbsp } from "@/lib/typography";

// Uneven pairs: narrow and wide, then the other way round.
const spans = ["md:col-span-5", "md:col-span-7", "md:col-span-7", "md:col-span-5"];

/** Featured projects on the home page. */
export default function ProjectGrid({ locale }: { locale: Locale }) {
  const projects = getDictionary(locale).projects.items.filter((project) => project.featured);

  return (
    <div className="mt-10 grid gap-x-10 gap-y-16 md:mt-14 md:grid-cols-12 md:gap-y-24">
      {projects.map((project, i) => (
        <article key={project.slug} className={spans[i % spans.length]}>
          <ProjectMedia
            project={project}
            locale={locale}
            sizes="(min-width: 1280px) 720px, (min-width: 768px) 58vw, 100vw"
          />
          <div className="mt-5 flex items-baseline justify-between gap-6">
            <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
              {project.title}
            </h3>
            <span className="text-neutral-400">{project.year}</span>
          </div>
          <p className="mt-3 max-w-2xl text-neutral-400">{nbsp(project.description)}</p>
          <div className="mt-5">
            <ProjectLinks project={project} locale={locale} />
          </div>
        </article>
      ))}
    </div>
  );
}
