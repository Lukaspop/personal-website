import { ServiceCard } from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import WaveEffects from "@/components/WaveEffect";
import { Code, Palette, Zap } from "lucide-react";
import { Poppins } from "next/font/google";
import { getDictionary, pagePath, type Locale } from "@/i18n";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const serviceIcons = [
  { icon: <Code size={20} />, color: "#6569f0" },
  { icon: <Palette size={20} />, color: "#fa2d37" },
  { icon: <Zap size={20} />, color: "#f59f1d" },
];

export default function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home;

  return (
    <div className="relative overflow-hidden">
      <section className="relative flex min-h-dvh items-center justify-center overflow-hidden">
        <WaveEffects />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent via-70% to-[#020202]" />
        <div className="relative z-10 px-6 text-center">
          <h1
            className={`${poppins.className} text-[clamp(4rem,8vw,6rem)] leading-tight font-bold tracking-[-0.024em] text-[#FAFAFA]`}
          >
            Lukaspop
            <span className="text-[#FF2455] drop-shadow-[0_0_25px_rgba(255,36,85,0.6)]">+</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl px-8 text-lg text-neutral-200 md:text-xl">
            {t.hero}
          </p>
        </div>
      </section>

      <section id="who-am-i" className="bg-[#020202] pt-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-primary font-bold">{t.whoTitle}</h2>

          <p className="mt-6 max-w-4xl leading-relaxed text-neutral-400">{t.whoText}</p>

          <p className="mt-4 text-neutral-400">
            {t.moreText}
            <a href={pagePath("about", locale)} className="text-primary ml-2 hover:underline">
              {t.moreLink}
            </a>
          </p>
        </div>
      </section>

      <section id="services" className="bg-[#020202] pt-24">
        <div className="mx-auto max-w-7xl px-6">
          <header className="mb-12 max-w-2xl">
            <h2 className="text-primary text-3xl font-bold md:text-4xl">{t.servicesTitle}</h2>
          </header>

          <div className="grid gap-6 md:grid-cols-3">
            {t.services.map((service, i) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={serviceIcons[i].icon}
                iconColor={serviceIcons[i].color}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="projekty" className="bg-[#020202] pt-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-primary mb-4 text-3xl font-bold md:text-4xl">{t.projectsTitle}</h2>

          <p className="mb-16 max-w-4xl leading-relaxed text-neutral-400">
            {t.projectsText}
            <a href={pagePath("projects", locale)} className="text-primary ml-2 hover:underline">
              {t.projectsLink}
            </a>
          </p>

          {t.projects.map((project, i) => (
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
            />
          ))}
        </div>
      </section>
    </div>
  );
}
