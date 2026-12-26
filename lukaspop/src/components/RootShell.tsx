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
