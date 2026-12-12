import Image from "next/image";
import type { SectionContext } from "@/app/components/website/s/storeSlug/storeSectionRegistry";
import StoreHeading from "@/app/components/website/shared/StoreHeading";
import { storeThemeStyle } from "@/app/helpers/website/storeThemeStyle";
import type { HeroSectionProps } from "@/app/lib/website/types";

type StoreHeroSectionProps = SectionContext & { data: HeroSectionProps };

/*
  Hero section: the store's own photo (its hero_image) in a well with a
  10px band of the store's color, then the vendor's headline in the
  store's face beside its subtext. Store layer only; no platform action.
*/
export default function StoreHeroSection({ store, sectionId, data }: StoreHeroSectionProps) {
  const headingId = `${sectionId}-heading`;
  const photo = store.hero_image;

  return (
    <section aria-labelledby={headingId} className="pt-28 first:pt-16 max-sm:pt-21 max-sm:first:pt-12">
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        <div className="relative aspect-[12/5] overflow-hidden rounded-[14px] border-t-[10px] border-store bg-store-tint max-md:aspect-[4/3]">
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
            {data.headline}
          </StoreHeading>
          <p className="max-w-[44ch] pb-1 text-[1.1rem] text-dusk-ink max-sm:text-base">
            <bdi>{data.subtext}</bdi>
          </p>
        </div>
      </div>
    </section>
  );
}
