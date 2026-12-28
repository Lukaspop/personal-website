import RootShell from "@/components/layout/RootShell";
import { layoutMetadata } from "@/i18n/metadata";

export const metadata = layoutMetadata("cs");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="cs">{children}</RootShell>;
}
