import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";
import { getDictionary, pagePath, type Locale } from "@/i18n";

export default function PrivacyView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).privacy;

  return (
    <PageWrapper>
      <section className="py-24">
        <h1 className="text-primary mb-6 text-5xl font-bold">{t.title}</h1>

        <p className="text-lg leading-relaxed text-neutral-400">{t.intro}</p>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-semibold">{t.collectionTitle}</h2>
          <p className="leading-relaxed text-neutral-400">{t.collectionText}</p>
          <ul className="ml-6 list-disc text-neutral-400">
            <li>{t.collectionItem}</li>
          </ul>
        </div>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-semibold">{t.googleTitle}</h2>
          <p className="leading-relaxed text-neutral-400">{t.googleText}</p>
          <p className="text-neutral-400">
            {t.googleMore}{" "}
            <Link
              href="https://policies.google.com/privacy"
              className="text-primary hover:underline"
              target="_blank"
            >
              {t.googleMoreLink}
            </Link>
            .
          </p>
        </div>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-semibold">{t.rightsTitle}</h2>
          <p className="leading-relaxed text-neutral-400">
            {t.rightsText}{" "}
            <a href="mailto:hello@lukaspop.com" className="text-primary hover:underline">
              hello@lukaspop.com
            </a>
            .
          </p>
        </div>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-semibold">{t.cookiesTitle}</h2>
          <p className="leading-relaxed text-neutral-400">
            {t.cookiesText}{" "}
            <Link href={pagePath("cookies", locale)} className="text-primary hover:underline">
              {t.cookiesLink}
            </Link>
            .
          </p>
        </div>
      </section>
    </PageWrapper>
  );
}
