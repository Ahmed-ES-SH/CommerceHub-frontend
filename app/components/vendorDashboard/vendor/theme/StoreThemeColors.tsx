"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeThemePanelClass, storeThemeTitleClass } from "@/app/lib/dashboard/storeThemeStyles";
import type { StoreTheme } from "@/app/lib/global/catalogTypes";
import { cn } from "@/app/lib/global/utils";

const WHITE_TEXT = "#ffffff";

/*
  The colors worked out from the chosen one, each with the reason in words
  (build notes 19). Needs the store layer on an ancestor.
*/
export default function StoreThemeColors({ theme }: { theme: StoreTheme }) {
  const t = useTranslation("storeTheme.colors");
  const sample = <span className="font-heading text-[2.8rem] leading-none font-extrabold">{t.sample}</span>;
  const tiles = [
    { id: "fill", swatch: "bg-store", title: t.fill.title, note: t.fill.note },
    {
      id: "onFill",
      swatch: "bg-store text-store-on",
      sample,
      title: t.onFill.title,
      note: theme.on_color === WHITE_TEXT ? t.onFill.white : t.onFill.dark,
    },
    {
      id: "onLight",
      swatch: "border border-kerb-line bg-canvas-white text-store-tx",
      sample,
      title: t.onLight.title,
      note: theme.text_color === theme.primary_color ? t.onLight.same : t.onLight.darker,
    },
    { id: "glass", swatch: "bg-store-tint", title: t.glass.title, note: t.glass.note },
  ];

  return (
    <section aria-labelledby="theme-colors-title" className={cn(storeThemePanelClass, "xl:col-span-2")}>
      <h2 id="theme-colors-title" className={storeThemeTitleClass}>
        {t.title}
      </h2>
      <ul className="m-0 grid list-none grid-cols-2 gap-5 p-0 lg:grid-cols-4">
        {tiles.map((tile) => (
          <li key={tile.id} className="flex min-w-0 flex-col gap-1.5">
            <div
              aria-hidden="true"
              className={cn("mb-1 grid h-[120px] place-items-center rounded-[14px] max-sm:h-20", tile.swatch)}
            >
              {tile.sample}
            </div>
            <span className="font-bold text-night-ink">{tile.title}</span>
            <span className="text-[0.86rem] text-dusk-ink">{tile.note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
