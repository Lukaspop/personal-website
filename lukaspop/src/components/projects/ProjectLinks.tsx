import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getDictionary, type Project } from "@/i18n";
import { projectLinks } from "@/i18n/projects";
import type { Locale } from "@/lib/routes";

/** Links under a project: its page here (arrow right) and the live website (arrow out, quieter). */
export default function ProjectLinks({ project, locale }: { project: Project; locale: Locale }) {
  const t = getDictionary(locale).projects;
  const { page, site, host } = projectLinks(project, locale);
  if (!page && !site) return null;

  return (
    <p className="flex flex-wrap gap-x-8 gap-y-2">
      {page && (
        <Link href={page} className="text-link">
          {t.caseLink} <ArrowRight aria-hidden className="inline h-4 w-4" />
        </Link>
      )}
      {site && (
        <a
          href={site}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 text-neutral-300 transition-colors hover:text-white"
        >
          {t.visit} {host} <ArrowUpRight aria-hidden className="inline h-4 w-4" />
          <span className="sr-only"> ({t.newTab})</span>
        </a>
      )}
    </p>
  );
}
