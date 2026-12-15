import type { LucideIcon } from "lucide-react";
import { cn } from "@/app/lib/global/utils";

/*
  The one badge style of the dashboard (build notes 04) for a product: an
  outlined pill with its own icon, so the word is never alone in a colour.
  A long label may wrap on a phone; the table's cells keep it on one line.
*/
export default function VendorProductBadge({
  icon: Icon,
  tone,
  label,
}: {
  icon: LucideIcon;
  tone: "ink" | "muted";
  label: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center gap-1.5 rounded-full border-[1.5px] bg-canvas-white px-2.5 text-[0.85rem] leading-tight font-semibold",
        tone === "ink" ? "border-night-ink text-night-ink" : "border-dusk-ink text-dusk-ink",
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" focusable="false" />
      <span>{label}</span>
    </span>
  );
}
