import type { ReactNode } from "react";

/** Frame of a macOS window around a picture or a video of a project. */
export default function MacWindow({
  title,
  action,
  children,
}: {
  title: string;
  /** Button at the right end of the title bar */
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-(--window-edge) bg-(--window) shadow-[0_24px_60px_rgb(0_0_0/0.35)] **:focus-visible:-outline-offset-3!">
      <div className="relative flex h-9 items-center px-4">
        <span aria-hidden className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </span>
        <span
          aria-hidden
          className="absolute inset-x-20 truncate text-center text-sm text-neutral-400"
        >
          {title}
        </span>
        {action}
      </div>
      {children}
    </div>
  );
}
