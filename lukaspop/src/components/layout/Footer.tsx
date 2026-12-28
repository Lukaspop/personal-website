import Link from "next/link";
import { getDictionary } from "@/i18n";
import { MAIL, pagePath, type Locale } from "@/lib/routes";

export default function Footer({ locale }: { locale: Locale }) {
  const { nav, footer: t } = getDictionary(locale);

  const links = [
    { href: pagePath("home", locale), label: nav.home },
    { href: pagePath("about", locale), label: nav.about },
    { href: pagePath("projects", locale), label: nav.projects },
  ];

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <Link
              href={pagePath("home", locale)}
              className="font-display block text-[22px] leading-none font-bold text-white"
            >
              Lukaspop
              <span className="text-primary">+</span>
            </Link>

            <p className="mb-2 text-sm text-neutral-400">Lukáš Pop © {new Date().getFullYear()}</p>
            <p className="text-sm text-neutral-400">{t.location}</p>
          </div>

          <div>
            <p className="mb-1 text-sm font-medium text-white">{t.quickLinks}</p>

            <ul className="text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 text-neutral-400 hover:text-white md:py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-1 text-sm font-medium text-white">{t.legal}</p>

            <ul className="text-sm">
              <li>
                <Link
                  href={pagePath("cookies", locale)}
                  className="inline-block py-2 text-neutral-400 hover:text-white md:py-1"
                >
                  {t.cookies}
                </Link>
              </li>

              <li>
                <Link
                  href={pagePath("privacy", locale)}
                  className="inline-block py-2 text-neutral-400 hover:text-white md:py-1"
                >
                  {t.privacy}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-1 text-sm font-medium text-white">{t.reachMe}</p>

            <ul className="text-sm">
              <li>
                <a
                  href={`mailto:${MAIL}`}
                  className="inline-block py-2 text-neutral-400 hover:text-white md:py-1"
                >
                  {MAIL}
                </a>
              </li>

              <li>
                <a
                  href="https://instagram.com/lukasspop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2 text-neutral-400 hover:text-white md:py-1"
                >
                  Instagram
                </a>
              </li>

              <li>
                <a
                  href="https://linkedin.com/in/lukas-pop/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2 text-neutral-400 hover:text-white md:py-1"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
