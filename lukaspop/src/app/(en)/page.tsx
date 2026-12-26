import HomeView from "@/views/HomeView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata("en", "home");

export default function Page() {
  return <HomeView locale="en" />;
}
