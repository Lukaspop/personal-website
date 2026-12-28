import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import MacWindow from "@/components/projects/MacWindow";
import MorphLink from "@/components/projects/MorphLink";
import ProjectVideo from "@/components/projects/ProjectVideo";
import { getDictionary, type Project } from "@/i18n";
import { projectLinks } from "@/i18n/projects";
import type { Locale } from "@/lib/routes";

/** Video or picture of a project, linked to its page or to the live website. */
export default function ProjectMedia({
  project,
  locale,
  sizes,
}: {
  project: Project;
  locale: Locale;
  sizes: string;
}) {
  const t = getDictionary(locale).projects;
  const { page, site, host } = projectLinks(project, locale);
  const link = page ? { href: page, label: `${project.title}: ${t.caseLink}` } : undefined;

  if (project.video)
    return (
      <ProjectVideo
        title={project.title}
        src={project.video}
        label={project.imageAlt}
        playLabel={`${t.playVideo}: ${project.title}`}
        pauseLabel={`${t.pauseVideo}: ${project.title}`}
        link={link}
      />
    );

  const image = (
    <Image
      src={project.image!}
      alt={project.imageAlt}
      width={1280}
      height={720}
      sizes={sizes}
      className="aspect-video w-full object-cover object-top"
    />
  );
  if (link)
    return (
      <MacWindow title={project.title}>
        <MorphLink {...link} className="block">
          {image}
        </MorphLink>
      </MacWindow>
    );
  return (
    <MacWindow
      title={host ?? project.title}
      action={site && <ArrowUpRight aria-hidden className="ml-auto h-4 w-4 text-neutral-400" />}
    >
      {site ? (
        <a
          href={site}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title}, ${host} (${t.newTab})`}
          className="block"
        >
          {image}
        </a>
      ) : (
        image
      )}
    </MacWindow>
  );
}
