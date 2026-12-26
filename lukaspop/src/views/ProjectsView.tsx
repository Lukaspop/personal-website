import PageWrapper from "@/components/PageWrapper";
import ProjectCard from "@/components/ProjectCard";
import { getDictionary, type Locale } from "@/i18n";

export default function ProjectsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).projects;

  return (
    <PageWrapper>
      <section className="mx-auto max-w-7xl pt-24 pb-16">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl font-bold text-white md:text-5xl">{t.title}</h1>

          <p className="text-lg text-neutral-400">{t.text}</p>
        </div>
      </section>

      <section className="max-w-7xl">
        {t.items.map((project, i) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            imagePath={project.image}
            imageAlt={project.imageAlt}
            align={i % 2 === 0 ? "left" : "right"}
            year={project.year}
            skills={project.skills}
            visitLink={project.link}
            locale={locale}
            as="h2"
          />
        ))}
      </section>
    </PageWrapper>
  );
}
