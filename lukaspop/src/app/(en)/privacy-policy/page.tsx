import PrivacyView from "@/views/PrivacyView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata("en", "privacy");

export default function Page() {
  return <PrivacyView locale="en" />;
}
