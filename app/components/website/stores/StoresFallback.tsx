import StoreDirectory from "@/app/components/website/shared/StoreDirectory";
import StoresLede from "@/app/components/website/stores/StoresLede";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { directoryPhoto } from "@/app/lib/global/directoryPhoto";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import { directoryList, directoryRow } from "@/app/lib/website/directoryRow";

const PLACEHOLDER_ROWS = 6;

/*
  The /stores page while its rows load: the heading row, then blank chips
  and the directory's empty frame (top rule, hairlines, blank posts and
  photos) at the size of real ones, so nothing moves when the stores arrive.
*/
export default function StoresFallback({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "directory");
  const common = getTranslations(locale, "common");
  // The blank chips carry the real words, unseen, so they wrap like the real ones.
  const chips = [t.filter.all, ...Object.values(common.storeCategories)];

  return (
    <StoreDirectory
      locale={locale}
      stores={[]}
      heading={{ level: 1, title: t.page.title, lede: <StoresLede locale={locale} /> }}
      filter={
        <div
          aria-hidden="true"
          className="invisible mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4"
        >
          <div className="flex flex-wrap gap-2 text-[0.86rem] font-bold">
            {chips.map((chip) => (
              <span key={chip} className="flex h-[34px] items-center border-2 px-[13px] pointer-coarse:h-11">
                {chip}
              </span>
            ))}
          </div>
          <p className="text-[0.92rem]">{formatPlural(common.store.stores, PLACEHOLDER_ROWS, locale)}</p>
        </div>
      }
      empty={
        <ul aria-hidden="true" className={directoryList}>
          {Array.from({ length: PLACEHOLDER_ROWS }, (_, index) => (
            <li key={index} className={directoryRow}>
              <span className="self-stretch rounded-[3px] bg-pavement-deep" />
              <span className={cn("block bg-pavement-deep", directoryPhoto)} />
              {/* On phones the text, not the photo, sets a row's height. */}
              <span className="max-sm:h-22" />
            </li>
          ))}
        </ul>
      }
      className="pt-14 pb-section max-sm:pt-10"
    />
  );
}
