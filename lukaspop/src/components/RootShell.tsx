import "@/app/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Poppins, Outfit } from "next/font/google";
import CookieConsentComponent from "@/components/CookieConsentComponent";
import type { Locale } from "@/i18n";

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

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lukáš Pop",
  url: "https://lukaspop.com",
  image: "https://lukaspop.com/private-images/ImageOfMyself.webp",
  jobTitle: "Full-stack developer",
  email: "mailto:hello@lukaspop.com",
  worksFor: { "@type": "Organization", name: "UX Fans s.r.o.", url: "https://www.uxf.cz" },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Faculty of Informatics and Statistics, Prague University of Economics and Business",
  },
  address: { "@type": "PostalAddress", addressLocality: "Liberec", addressCountry: "CZ" },
  sameAs: [
    "https://www.linkedin.com/in/lukas-pop/",
    "https://github.com/Lukaspop",
    "https://instagram.com/lukasspop",
  ],
  knowsAbout: ["React", "Next.js", "TypeScript", "PHP", "Symfony", "GraphQL", "PostgreSQL"],
};

export default function RootShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={locale} className={`${outfit.variable} ${poppins.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <CookieConsentComponent locale={locale} />

        <div className="pointer-events-none fixed top-0 right-0 left-0 z-[999]">
          <div className="pointer-events-auto">
            <Navbar locale={locale} />
          </div>
        </div>

        <main>{children}</main>

        <Footer locale={locale} />
      </body>
    </html>
  );
}
