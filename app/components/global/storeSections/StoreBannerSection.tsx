import BagShape from "@/app/components/global/BagShape";
import StoreHeading, { type StoreHeadingSize } from "@/app/components/global/StoreHeading";
import StoreName from "@/app/components/global/StoreName";
import StoreButton from "@/app/components/global/storeSections/StoreButton";
import type { SectionContext } from "@/app/components/global/storeSections/storeSectionRegistry";
import { localizeHref } from "@/app/helpers/global/localizeHref";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { BannerSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

type StoreBannerSectionProps = SectionContext & { data: BannerSectionProps };

/**
 * The banner's type steps down as the seller's line grows (build notes 16):
 * the loud size up to 70 characters, the middle one up to 130, the small one
 * above that.
 */
const BANNER_MEDIUM_LENGTH = 70;
const BANNER_LONG_LENGTH = 130;

function bannerSize(length: number): StoreHeadingSize {
  if (length <= BANNER_MEDIUM_LENGTH) return "bannerLarge";
  if (length <= BANNER_LONG_LENGTH) return "bannerMedium";
  return "bannerSmall";
}

/*
  A banner in the store's own colors (build notes 16): the seller's line in
  the store's face on its fill, the button under it when the seller gave a
  label and a link, and the store's bag drawn beside them on its tint. The
  bag carries the store's name, in the same lettering the cart's bags use.
  The line shrinks as it grows, so a long one still fits; a short one keeps
  the loud size. On a phone the bag is hidden and the button follows the
  text.
*/
export default function StoreBannerSection({ store, locale, sectionId, data }: StoreBannerSectionProps) {
  const headingId = `${sectionId}-heading`;
  const bag = store.theme.bag;

  return (
    <section aria-labelledby={headingId} className="pt-28 first:pt-16 max-sm:pt-21 max-sm:first:pt-12">
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        <div className="grid overflow-hidden rounded-xl bg-store text-store-on lg:grid-cols-[3fr_1fr]">
          <div className="flex min-w-0 flex-col items-start justify-between gap-6 p-9 max-sm:p-6">
            <StoreHeading
              store={store}
              size={bannerSize(data.text.length)}
              tone="fill"
              id={headingId}
              className="whitespace-pre-line wrap-anywhere"
            >
              {data.text}
            </StoreHeading>
            {data.cta_label && data.cta_href && (
              <StoreButton variant="outline" href={localizeHref(locale, data.cta_href)}>
                <bdi>{data.cta_label}</bdi>
              </StoreButton>
            )}
          </div>
          <div className="hidden items-end justify-center bg-store-tint px-6 pt-6 lg:flex">
            <div
              aria-hidden="true"
              className="relative shrink-0"
              style={{ width: bag.width, height: bag.height }}
            >
              <BagShape handle={bag.handle} width={bag.width} height={bag.height} />
              <div className="absolute inset-x-0 top-1/2 z-2 -translate-y-1/2 px-3 text-center text-store-on">
                <StoreName store={store} role="bag" className="block" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
