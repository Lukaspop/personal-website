"use client";

import { useState } from "react";
import { MAIL } from "@/lib/routes";
import type { Dictionary } from "@/i18n";

export default function CopyMail({ t }: { t: Dictionary["contact"] }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(MAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${MAIL}`;
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="font-display decoration-primary hover:text-primary mt-6 block cursor-pointer text-[clamp(1.5rem,8.2vw,7.3rem)] leading-tight font-bold tracking-[-0.03em] text-white underline decoration-2 underline-offset-[0.18em] transition-colors md:decoration-4"
      >
        {MAIL}
      </button>
      <p aria-live="polite" className="mt-6 text-neutral-400 md:text-right md:text-lg">
        {copied ? (
          t.copied
        ) : (
          <>
            {t.copyHint}{" "}
            <a href={`mailto:${MAIL}`} className="text-white underline underline-offset-4">
              {t.mailLink}
            </a>
            .
          </>
        )}
      </p>
    </>
  );
}
