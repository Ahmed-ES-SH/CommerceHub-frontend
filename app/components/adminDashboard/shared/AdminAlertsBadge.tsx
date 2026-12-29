import { getAdminCounts } from "@/app/helpers/dashboard/getAdminCounts";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const HIGHEST_SHOWN = 99;

/* White on the Night Ink menu; Night Ink on the white top bar, at the corner of the menu button. */
const PLACES = {
  menuRow: "ms-auto h-6 min-w-6 bg-canvas-white text-[0.8rem] text-night-ink",
  menuButton: "absolute -top-0.5 -end-1 h-5 min-w-5 bg-night-ink text-[0.75rem] text-canvas-white",
};

/*
  The number of open alerts (build notes 10): nothing at 0 or when it can't be
  read, "99+" above 99. The caller has called requirePlatformAdmin().
*/
export default async function AdminAlertsBadge({
  locale,
  place,
}: {
  locale: Locale;
  place: keyof typeof PLACES;
}) {
  const open = await getAdminCounts();
  if (!open) return null;

  const t = getTranslations(locale, "adminFrame");
  const shown =
    open > HIGHEST_SHOWN ? `${formatNumber(HIGHEST_SHOWN, locale)}+` : formatNumber(open, locale);

  return (
    <>
      <span
        aria-hidden="true"
        className={cn("tnum inline-grid place-items-center rounded-full px-1.5 leading-none font-bold", PLACES[place])}
      >
        {/* Or Arabic would read "99+" as "+99". Not on the span, whose place follows the page. */}
        <bdi dir="ltr">{shown}</bdi>
      </span>
      <span className="sr-only">{formatPlural(t.openCount, open, locale)}</span>
    </>
  );
}
