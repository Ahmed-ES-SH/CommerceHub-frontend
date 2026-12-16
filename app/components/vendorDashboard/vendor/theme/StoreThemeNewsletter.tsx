"use client";

import StoreHeading from "@/app/components/global/StoreHeading";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import { pillButton } from "@/app/lib/global/pillButton";
import type { NewsletterCtaSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";
import { cn } from "@/app/lib/global/utils";

/*
  The newsletter box in the width of one tile (build notes 19). The
  storefront's own section lays itself out by the width of the window, so it
  doesn't fit here. Needs the store layer on an ancestor.
*/
export default function StoreThemeNewsletter({
  store,
  texts,
}: {
  store: StoreCard;
  texts: NewsletterCtaSectionProps;
}) {
  const t = useTranslation("storefront.newsletter");

  return (
    <div
      inert
      className="flex flex-1 flex-col justify-between gap-5 rounded-xl border-t-[10px] border-store bg-store-tint p-5 max-md:p-3.5 md:flex-row md:items-center md:gap-8"
    >
      <div className="min-w-0">
        <StoreHeading store={store} size="bannerMedium" className="break-words">
          {texts.heading}
        </StoreHeading>
        <p className="m-0 mt-3 text-[0.95rem]">
          <bdi>{texts.body}</bdi>
        </p>
      </div>
      <div className="flex flex-col items-start gap-3 md:w-72 md:flex-none">
        <span
          dir="ltr"
          className="flex h-[46px] w-full items-center overflow-hidden rounded-full border-2 border-night-ink bg-canvas-white px-[18px] text-dusk-ink"
        >
          {t.emailPlaceholder}
        </span>
        <span className={cn(pillButton({ variant: "line" }), "max-w-full")}>
          <bdi className="truncate">{texts.button_label}</bdi>
        </span>
      </div>
    </div>
  );
}
