import type { ReactNode } from "react";
import type { StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  A small drawing of what each section looks like (build notes 19). Only
  shapes in the platform tokens: it says what the section does at a glance,
  and a screen reader hears the card's text instead.
*/

const line = "rounded-[3px] bg-night-ink/20";
const block = "rounded-[3px] bg-pavement-deep";
const accent = "rounded-full bg-marigold";

const sketches: Record<StoreSectionType, ReactNode> = {
  hero: (
    <>
      <div className={`${block} h-1/2`} />
      <div className={`${line} h-2 w-3/4`} />
      <div className={`${line} h-1.5 w-1/2`} />
    </>
  ),
  featured_products: (
    <>
      <div className={`${line} h-2 w-1/3`} />
      <div className="flex flex-1 gap-1.5">
        <div className={`${block} flex-1`} />
        <div className={`${block} flex-1`} />
        <div className={`${block} flex-1`} />
      </div>
    </>
  ),
  product_grid: (
    <>
      <div className={`${line} h-2 w-1/3`} />
      <div className="flex gap-1">
        <div className={`${accent} h-1.5 w-6`} />
        <div className={`${line} h-1.5 w-6`} />
        <div className={`${line} h-1.5 w-6`} />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-1.5">
        <div className={`${block}`} />
        <div className={`${block}`} />
        <div className={`${block}`} />
      </div>
    </>
  ),
  categories_grid: (
    <>
      <div className={`${line} h-2 w-1/3`} />
      <div className="grid flex-1 grid-cols-3 gap-1.5">
        <div className={`${block}`} />
        <div className={`${block}`} />
        <div className={`${block}`} />
      </div>
    </>
  ),
  banner: (
    <div className="flex flex-1 items-center justify-between gap-2 rounded-lg bg-night-ink px-2">
      <div className={`${line} h-2 w-1/2 bg-ink-mist`} />
      <div className={`${accent} h-2.5 w-8`} />
    </div>
  ),
  text_image: (
    <div className="flex flex-1 gap-2">
      <div className="flex flex-1 flex-col justify-center gap-1.5">
        <div className={`${line} h-2 w-2/3`} />
        <div className={`${line} h-1.5 w-full`} />
        <div className={`${line} h-1.5 w-3/4`} />
      </div>
      <div className={`${block} w-1/3`} />
    </div>
  ),
  faq: (
    <div className="flex flex-1 flex-col gap-1.5">
      <div className={`${line} h-2 w-1/2`} />
      <div className={`${block} h-2.5`} />
      <div className={`${block} h-2.5`} />
      <div className={`${block} h-2.5`} />
    </div>
  ),
  newsletter_cta: (
    <div className="flex flex-1 flex-col items-center justify-center gap-1.5 rounded-lg bg-pavement-deep">
      <div className={`${line} h-2 w-1/2`} />
      <div className="flex w-2/3 gap-1">
        <div className="h-2.5 flex-1 rounded-[3px] bg-canvas-white" />
        <div className={`${accent} h-2.5 w-6`} />
      </div>
    </div>
  ),
};

export default function LandingPageSectionSketch({ type }: { type: StoreSectionType }) {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[3/2] w-full flex-col gap-1.5 rounded-lg bg-pavement p-2"
    >
      {sketches[type]}
    </div>
  );
}
