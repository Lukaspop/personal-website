import "@/app/styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Poppins, Outfit } from "next/font/google";
import CookieConsentComponent from "@/components/layout/CookieConsentComponent";
import JsonLd from "@/components/layout/JsonLd";
import Secrets from "@/components/secrets/Secrets";
import { getDictionary } from "@/i18n";
import { themeScript } from "@/lib/head";
import { person, website } from "@/lib/schema";
import type { Locale } from "@/lib/routes";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export default function RootShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${outfit.variable} ${poppins.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- this is a root layout */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <link rel="icon" href="/icons/red.png" />
        </noscript>
      </head>
      <body>
        <a
          href="#content"
          className="fixed top-4 left-6 z-30 bg-(--bg) px-4 py-2 text-white not-focus:sr-only"
        >
          {t.nav.skip}
        </a>
        <JsonLd data={[person, website]} />
        <CookieConsentComponent locale={locale} translation={t.cookieConsent} />

        <Navbar locale={locale} t={t.nav} />

        <main id="content">{children}</main>

        <Footer locale={locale} />

        <Secrets t={t.secrets} />
      </body>
    </html>
  );
}
