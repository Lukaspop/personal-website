import { caseMetadata } from "@/i18n/metadata";
import { caseSlugs, type CaseSlug } from "@/lib/routes";
import CaseView from "@/views/CaseView";

type Props = { params: Promise<{ slug: CaseSlug }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  return caseMetadata("cs", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <CaseView locale="cs" slug={(await params).slug} />;
}
