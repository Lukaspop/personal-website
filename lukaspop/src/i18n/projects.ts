import type { Project } from "@/i18n";
import { casePath, caseSlugs, type Locale } from "@/lib/routes";

/** The picture of a project, for a video its first frame. */
export const projectImage = (project: Project) => project.image ?? `${project.video}.jpg`;

/** Where a project leads: its own page and the live website. */
export function projectLinks(project: Project, locale: Locale) {
  const slug = caseSlugs.find((s) => s === project.slug);
  const site = project.link;
  return {
    page: slug && casePath(slug, locale),
    site,
    host: site && new URL(site).host.replace(/^www\./, ""),
  };
}
