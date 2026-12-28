import { caseMetadata } from "@/i18n/metadata";
import { caseSlugs, type CaseSlug } from "@/lib/routes";
import CaseView from "@/views/CaseView";

type Props = { params: Promise<{ slug: CaseSlug }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  return caseMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <CaseView locale="en" slug={(await params).slug} />;
}
