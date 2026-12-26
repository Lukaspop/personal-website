import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";
import { getDictionary, type Locale } from "@/i18n";

export default function CookiesView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).cookies;

  return (
    <PageWrapper>
      <section className="py-24">
        <h1 className="text-primary mb-8 text-5xl font-bold">{t.title}</h1>

        <p className="text-lg leading-relaxed text-neutral-400">{t.intro}</p>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-semibold">{t.usedTitle}</h2>
          <ul className="space-y-3 text-neutral-400">
            <li>
              <strong className="text-white">{t.essentialTitle}</strong> – {t.essentialText}
            </li>
            <li>
              <strong className="text-white">{t.analyticalTitle}</strong> – {t.analyticalText}
            </li>
          </ul>
        </div>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-semibold">{t.manageTitle}</h2>
          <p className="leading-relaxed text-neutral-400">{t.manageText}</p>
        </div>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-semibold">{t.toolsTitle}</h2>
          <p className="leading-relaxed text-neutral-400">{t.toolsText}</p>
          <p className="text-neutral-400">
            {t.moreInfo}{" "}
            <Link
              href="https://policies.google.com/privacy"
              className="text-primary hover:underline"
              target="_blank"
            >
              {t.moreInfoLink}
            </Link>
            .
          </p>
        </div>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-semibold">{t.retentionTitle}</h2>
          <p className="text-neutral-400">{t.retentionText}</p>
        </div>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-semibold">{t.controllerTitle}</h2>
          <p className="text-neutral-400">
            {t.controllerText}{" "}
            <a href="mailto:hello@lukaspop.com" className="text-primary hover:underline">
              hello@lukaspop.com
            </a>
            .
          </p>
        </div>
      </section>
    </PageWrapper>
  );
}
