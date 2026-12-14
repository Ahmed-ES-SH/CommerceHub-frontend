import Image from "next/image";
import type { SectionContext } from "@/app/components/website/s/storeSlug/storeSectionRegistry";
import StoreButton from "@/app/components/website/s/storeSlug/StoreButton";
import StoreHeading from "@/app/components/global/StoreHeading";
import { localizeHref } from "@/app/helpers/global/localizeHref";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { HeroSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

type StoreHeroSectionProps = SectionContext & { data: HeroSectionProps };

/*
  Hero section: the store's own photo (its hero_image) in a well with a
  10px band of the store's color, then the vendor's heading in the store's
  face beside its subheading, and the vendor's button when they gave a
  label and a link. Store layer only; no platform action.
  A section image_key is checked but not drawn yet; the demo hero uses the
  store's photo (section photos land with T030).
*/
export default function StoreHeroSection({ store, locale, sectionId, data }: StoreHeroSectionProps) {
  const headingId = `${sectionId}-heading`;
  const photo = store.hero_image;

  return (
    <section aria-labelledby={headingId} className="pt-28 first:pt-16 max-sm:pt-21 max-sm:first:pt-12">
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        <div className="relative aspect-[12/5] overflow-hidden rounded-xl border-t-[10px] border-store bg-store-tint max-md:aspect-[4/3]">
          <Image
            src={photo.url}
            alt={photo.alt_text}
            fill
            sizes="(max-width: 1240px) 100vw, 1184px"
            loading="eager"
            className="object-cover"
          />
        </div>
        <div className="mt-9 grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-end gap-x-14 gap-y-4 max-md:mt-7 max-md:grid-cols-1">
          <StoreHeading store={store} size="hero" id={headingId}>
            {data.heading}
          </StoreHeading>
          <div className="max-w-[44ch] pb-1">
            <p className="text-[1.1rem] text-dusk-ink max-sm:text-base">
              <bdi>{data.subheading}</bdi>
            </p>
            {data.cta_label && data.cta_href && (
              <StoreButton href={localizeHref(locale, data.cta_href)} className="mt-5">
                <bdi>{data.cta_label}</bdi>
              </StoreButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
