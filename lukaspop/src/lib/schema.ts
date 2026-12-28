import { MAIL, SITE_URL } from "@/lib/routes";

const PERSON = { "@id": `${SITE_URL}/#person` };

export const person = {
  ...PERSON,
  "@type": "Person",
  name: "Lukáš Pop",
  url: SITE_URL,
  image: `${SITE_URL}/private-images/ImageOfMyself.webp`,
  jobTitle: "Full-stack developer",
  email: `mailto:${MAIL}`,
  worksFor: { "@type": "Organization", name: "UX Fans s.r.o.", url: "https://www.uxf.cz" },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Faculty of Informatics and Statistics, Prague University of Economics and Business",
  },
  address: ["Liberec", "Praha"].map((city) => ({
    "@type": "PostalAddress",
    addressLocality: city,
    addressCountry: "CZ",
  })),
  sameAs: [
    "https://www.linkedin.com/in/lukas-pop/",
    "https://github.com/Lukaspop",
    "https://instagram.com/lukasspop",
  ],
  knowsAbout: ["React", "Next.js", "TypeScript", "PHP", "Symfony", "GraphQL", "PostgreSQL"],
};

/** Google takes the name shown above the search result from here. */
export const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Lukaspop",
  alternateName: ["Lukáš Pop", "lukaspop.com"],
  url: `${SITE_URL}/`,
  inLanguage: ["cs", "en"],
  publisher: PERSON,
};

export const profilePage = (path: string, locale: string) => ({
  "@type": "ProfilePage",
  url: SITE_URL + path,
  inLanguage: locale,
  mainEntity: PERSON,
});

export const work = (w: {
  name: string;
  description: string;
  path: string;
  image: string;
  year: string;
  keywords: string[];
  locale: string;
}) => ({
  "@type": "CreativeWork",
  name: w.name,
  description: w.description,
  url: SITE_URL + w.path,
  image: SITE_URL + w.image,
  dateCreated: w.year,
  keywords: w.keywords,
  inLanguage: w.locale,
  creator: PERSON,
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: SITE_URL + path,
  })),
});
