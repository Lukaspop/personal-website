import CopyMail from "@/components/layout/CopyMail";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/lib/routes";

export default function ContactSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).contact;
  return (
    <section id="contact" className="scroll-mt-8 pt-20 md:pt-32">
      <h2>{t.title}</h2>
      <CopyMail t={t} />
    </section>
  );
}
