import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

/* One titled section of the store page: plain by default, or the one dark review block. */
export default function AdminStorePanel({
  id,
  title,
  tone = "plain",
  className,
  children,
}: {
  id: string;
  title: ReactNode;
  tone?: "plain" | "dark";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "flex min-w-0 flex-col gap-4",
        tone === "dark"
          ? "focus-on-dark rounded-[14px] bg-night-ink p-5 text-canvas-white max-sm:p-4"
          : "border-t-2 border-night-ink pt-4 text-night-ink",
        className,
      )}
    >
      <h2
        id={id}
        className={cn(
          "text-[1.15rem] leading-tight font-bold wrap-anywhere",
          tone === "dark" ? "text-canvas-white" : "text-night-ink",
        )}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
