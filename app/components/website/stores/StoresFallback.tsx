import StoreDirectory from "@/app/components/website/shared/StoreDirectory";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const PLACEHOLDER_ROWS = 6;

/*
  The /stores page while its rows load: the heading row, then the
  directory's empty frame (top rule, hairlines and blank posts) at the
  height of real rows, so nothing moves when the stores arrive.
*/
export default function StoresFallback({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "directory").page;

  return (
    <StoreDirectory
      locale={locale}
      stores={[]}
      heading={{ level: 1, title: t.title, lede: t.lede }}
      empty={
        <ul aria-hidden="true" className="mt-[58px] border-t-2 border-night-ink">
          {Array.from({ length: PLACEHOLDER_ROWS }, (_, index) => (
            <li key={index} className="grid grid-cols-[10px_1fr] border-b border-kerb-line py-[22px]">
              <span className="h-12 rounded-[3px] bg-pavement-deep" />
            </li>
          ))}
        </ul>
      }
      className="pt-14 pb-28 max-sm:pt-10 max-sm:pb-21"
    />
  );
}
