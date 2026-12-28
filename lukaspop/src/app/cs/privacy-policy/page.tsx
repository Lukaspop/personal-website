import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/i18n/metadata";
import LegalView from "@/views/LegalView";

export const metadata = pageMetadata("cs", "privacy");

export default function Page() {
  return <LegalView locale="cs" t={getDictionary("cs").privacy} />;
}
