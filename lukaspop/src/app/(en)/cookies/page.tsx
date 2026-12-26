import CookiesView from "@/views/CookiesView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata("en", "cookies");

export default function Page() {
  return <CookiesView locale="en" />;
}
