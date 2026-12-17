import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import PillLink from "@/app/components/global/PillLink";
import { cn } from "@/app/lib/global/utils";

type DashboardPageHeadingProps = {
  /** The page's title; a product or store name goes in <bdi>. */
  title: ReactNode;
  /** The h1's id, for a region that the heading names. */
  id?: string;
  /** A small image beside the title, such as the product's main photo. */
  leading?: ReactNode;
  /** One line or a date: beside the title when it fits, under it when not. */
  description?: ReactNode;
  /** The way back to the list this page belongs to. */
  back?: { href: string; label: string };
  /** The page's main action, at the end of the row. */
  action?: ReactNode;
  className?: string;
};

/*
  The heading of every dashboard page. In a tool the title only names the
  page, so it takes one row: the way back, the title with its line, and the
  page's action. The frame already sets the space around it.
*/
export default function DashboardPageHeading({
  title,
  id,
  leading,
  description,
  back,
  action,
  className,
}: DashboardPageHeadingProps) {
  return (
    <header className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 text-night-ink", className)}>
      {back && (
        <div className="max-md:w-full">
          <PillLink href={back.href} variant="lineSmall">
            <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" focusable="false" />
            {back.label}
          </PillLink>
        </div>
      )}
      {leading && <div className="flex-none">{leading}</div>}
      <div className="flex min-w-0 flex-1 basis-52 flex-wrap items-baseline gap-x-3 gap-y-1">
        {/* No cn() here: it takes text-tool-title for a colour and drops it. */}
        <h1 id={id} className="text-tool-title max-w-full wrap-anywhere">
          {title}
        </h1>
        {description && <p className="text-sm text-dusk-ink">{description}</p>}
      </div>
      {action && <div className="flex flex-none flex-wrap items-center gap-2">{action}</div>}
    </header>
  );
}
