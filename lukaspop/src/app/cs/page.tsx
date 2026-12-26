import HomeView from "@/views/HomeView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata("cs", "home");

export default function Page() {
  return <HomeView locale="cs" />;
}
