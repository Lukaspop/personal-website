import ContactSection from "@/components/layout/ContactSection";
import ProjectCarousel from "@/components/projects/ProjectCarousel";
import ProjectLinks from "@/components/projects/ProjectLinks";
import ProjectMedia from "@/components/projects/ProjectMedia";
import { getDictionary } from "@/i18n";
import { projectImage } from "@/i18n/projects";
import type { Locale } from "@/lib/routes";
import { nbsp } from "@/lib/typography";

export default function ProjectsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).projects;

  const items = t.items.map((project) => ({
    slug: project.slug,
    title: project.title,
    image: projectImage(project),
    media: <ProjectMedia project={project} locale={locale} sizes="(min-width: 768px) 60vw, 86vw" />,
    text: (
      <>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8">
          <h2 className="text-2xl md:text-4xl">{project.title}</h2>
          <ProjectLinks project={project} locale={locale} />
        </div>
        <p className="mt-3 max-w-3xl text-neutral-300">{nbsp(project.description)}</p>
        <p className="mt-2 text-neutral-400">
          {project.year}, {project.skills.join(", ")}
        </p>
      </>
    ),
  }));

  return (
    <div className="pt-28 pb-16 md:pb-24">
      <ProjectCarousel
        heading={t.title}
        items={items}
        labels={{ previous: t.previous, next: t.next }}
      />
      <div className="mx-auto max-w-7xl px-6">
        <ContactSection locale={locale} />
      </div>
    </div>
  );
}
