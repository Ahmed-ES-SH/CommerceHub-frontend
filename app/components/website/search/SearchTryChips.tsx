import Link from "next/link";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/website/routes";

// "Try" chips under the refine field (DESIGN.md, Chips): each runs its search at once.
export default function SearchTryChips({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "search");

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 text-[0.92rem] text-awning-mist">
      {t.try}
      {Object.values(t.chips).map((chip) => (
        <Link
          key={chip}
          href={routes.search(locale, chip)}
          scroll={false}
          className="rounded-full border border-canvas-white/30 bg-canvas-white/12 px-3 py-[3px] text-canvas-white no-underline transition-colors duration-150 hover:bg-canvas-white/22"
        >
          {chip}
        </Link>
      ))}
    </div>
  );
}
