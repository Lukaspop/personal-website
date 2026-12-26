import PrivacyView from "@/views/PrivacyView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata("cs", "privacy");

export default function Page() {
  return <PrivacyView locale="cs" />;
}
