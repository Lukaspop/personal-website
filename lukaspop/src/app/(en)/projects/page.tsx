import ProjectsView from "@/views/ProjectsView";
import { pageMetadata } from "@/i18n/metadata";

export const metadata = pageMetadata("en", "projects");

export default function Page() {
  return <ProjectsView locale="en" />;
}
