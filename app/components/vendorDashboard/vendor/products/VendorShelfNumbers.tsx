"use client";

import { Boxes, CircleAlert, FilePenLine, Tag, type LucideIcon } from "lucide-react";
import type { ShelfFlags } from "@/app/helpers/dashboard/vendorStock";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type Tile = {
  key: keyof ShelfFlags;
  icon: LucideIcon;
  /** The first tile is the solid one; Sold out is red with its icon, not by colour alone. */
  tone: "solid" | "plain" | "alert";
};

const tiles: Tile[] = [
  { key: "on_sale", icon: Tag, tone: "solid" },
  { key: "low", icon: Boxes, tone: "plain" },
  { key: "sold_out", icon: CircleAlert, tone: "alert" },
  { key: "drafts", icon: FilePenLine, tone: "plain" },
];

/*
  The four numbers above the filters (build notes 5, design): what is on
  sale, nearly gone, gone and still a draft, for the whole store. The server
  counts them; this only shows them, as a list a screen reader reads once.
*/
export default function VendorShelfNumbers({ locale, shelf }: { locale: Locale; shelf: ShelfFlags }) {
  const t = useTranslation("vendorProducts.shelf");

  return (
    <ul
      aria-label={t.label}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {tiles.map(({ key, icon: Icon, tone }) => (
        <li
          key={key}
          className={cn(
            "flex items-center justify-between gap-4 rounded-2xl p-5 sm:p-6",
            tone === "solid"
              ? "bg-night-ink text-canvas-white"
              : "border border-kerb-line bg-canvas-white text-night-ink",
          )}
        >
          <div className="flex min-w-0 flex-col gap-1.5">
            <span className={cn("text-[0.95rem] font-semibold", tone === "solid" ? "text-ink-haze" : "text-dusk-ink")}>
              {t[key]}
            </span>
            <span
              className={cn(
                "tnum font-heading text-[2.25rem] leading-none font-extrabold",
                tone === "alert" && "text-error-brick",
              )}
            >
              {formatNumber(shelf[key], locale)}
            </span>
          </div>
          <span
            aria-hidden="true"
            className={cn(
              "grid size-12 shrink-0 place-items-center rounded-full",
              tone === "solid" && "bg-ink-raised text-marigold",
              tone === "plain" && "bg-pavement text-night-ink",
              tone === "alert" && "bg-pavement text-error-brick",
            )}
          >
            <Icon className="size-6" focusable="false" />
          </span>
        </li>
      ))}
    </ul>
  );
}
