import type { Metadata } from "next";
import NotFoundView from "@/views/NotFoundView";
import { getDictionary } from "@/i18n";

const { notFound } = getDictionary("cs");

export const metadata: Metadata = {
  title: notFound.title,
  description: notFound.text,
  robots: { index: false },
};

// Shown for unknown addresses with status 404, see src/proxy.ts.
export default function Page() {
  return <NotFoundView locale="cs" t={notFound} />;
}
