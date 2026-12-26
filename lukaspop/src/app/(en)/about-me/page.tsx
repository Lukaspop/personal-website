import AboutView from "@/views/AboutView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata("en", "about");

export default function Page() {
  return <AboutView locale="en" />;
}
