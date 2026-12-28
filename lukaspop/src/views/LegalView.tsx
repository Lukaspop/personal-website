import Link from "next/link";
import PageWrapper from "@/components/layout/PageWrapper";
import { MAIL, pagePath, type Locale } from "@/lib/routes";
import { nbsp } from "@/lib/typography";
import type { Dictionary } from "@/i18n";

/** Cookies and privacy. Links are written in the texts as [target:words]. */
export default function LegalView({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary["cookies"] | Dictionary["privacy"];
}) {
  const targets: Record<string, string> = {
    mail: `mailto:${MAIL}`,
    cookies: pagePath("cookies", locale),
    privacy: pagePath("privacy", locale),
    cloudflare: "https://www.cloudflare.com/privacypolicy/",
    uoou: "https://uoou.gov.cz",
  };

  const withLinks = (text: string) =>
    nbsp(text)
      .split(/\[(\w+:[^\]]+)\]/)
      .map((part, i) => {
        if (i % 2 === 0) return part;
        const [target, words] = part.split(":");
        return (
          <Link
            key={i}
            href={targets[target]}
            className="decoration-primary text-white underline decoration-2 underline-offset-4"
          >
            {words}
          </Link>
        );
      });

  return (
    <PageWrapper>
      <article className="max-w-2xl pt-16 text-lg text-neutral-300 md:pt-24">
        <h1 className="font-display text-4xl font-bold text-white md:text-5xl">{t.title}</h1>
        <p className="mt-6 text-xl text-white">{withLinks(t.intro)}</p>

        {t.sections.map((section) => (
          <section key={section.title} className="mt-12">
            <h2 className="text-2xl font-semibold">{section.title}</h2>
            {section.text.map((text) => (
              <p key={text} className="mt-3">
                {withLinks(text)}
              </p>
            ))}
            {"list" in section && section.list && (
              <dl className="mt-5 border-t border-white/15">
                {section.list.map((item) => (
                  <div
                    key={item.name}
                    className="grid gap-x-6 border-b border-white/15 py-3 sm:grid-cols-[8rem_1fr_auto]"
                  >
                    <dt className="font-medium text-white">{item.name}</dt>
                    <dd>{item.use}</dd>
                    <dd className="text-neutral-400">{item.time}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        ))}

        <p className="mt-12 text-base text-neutral-400">{t.updated}</p>
      </article>
    </PageWrapper>
  );
}
