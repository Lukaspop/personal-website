import { ReactNode } from "react";

interface PageWrapperProps {
  children: ReactNode;
}

export default function PageWrapper({ children }: PageWrapperProps) {
  return <div className="mx-auto max-w-7xl px-6 pt-20 pb-16 md:pb-24">{children}</div>;
}
