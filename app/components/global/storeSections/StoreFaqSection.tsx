"use client";

import Image from "next/image";
import StoreHeading from "@/app/components/global/StoreHeading";
import StoreFaqList from "@/app/components/global/storeSections/StoreFaqList";
import type { SectionContext } from "@/app/components/global/storeSections/storeSectionRegistry";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { FaqSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";
import { cn } from "@/app/lib/global/utils";

type StoreFaqSectionProps = SectionContext & { data: FaqSectionProps; pageData: StorePageData };

/*
  Questions in the store's own colors (build notes 16): the heading on its
  fill beside the white questions panel, with a photo of the store's last
  pictured product under it filling the rest of the panel. With one or two
  questions the heading becomes a band above the panel, which takes the full
  width, and the photo stays out. On a phone the photo stays out and the
  heading is a short band. The panel keeps its own open state.
*/
export default function StoreFaqSection({ store, sectionId, data, pageData }: StoreFaqSectionProps) {
  const headingId = `${sectionId}-heading`;
  const t = useTranslation("storefront.faq");
  const photo = [...pageData.products].reverse().find((product) => product.image)?.image ?? null;
  const hasHeading = data.heading !== null;
  const hasPhoto = photo !== null;
  const stacked = data.items.length <= 2;
  const showPhoto = !stacked && hasPhoto;
  /*
    The coloured panel holds the heading and the photo. Without a heading the
    photo is all it carries, and both stay out on a phone, so there it would
    be an empty band; with neither it is not drawn at all.
  */
  const showPanel = hasHeading || showPhoto;

  return (
    <section
      aria-labelledby={hasHeading ? headingId : undefined}
      aria-label={hasHeading ? undefined : t.label}
      className="pt-section"
    >
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        <div className={cn("grid gap-6", showPanel && !stacked && "lg:grid-cols-[1fr_2fr]")}>
          {showPanel && (
            <div
              className={cn(
                "flex flex-col justify-between overflow-hidden rounded-xl bg-store p-9 text-store-on max-sm:min-h-[120px] max-sm:justify-center max-sm:p-6",
                !hasHeading && "max-sm:hidden",
              )}
            >
              {hasHeading && (
                <StoreHeading store={store} size="section" id={headingId} tone="fill" className="max-w-[16ch]">
                  {data.heading}
                </StoreHeading>
              )}
              {showPhoto && (
                <div
                  className={cn(
                    "relative mt-6 hidden min-h-[200px] flex-1 overflow-hidden rounded-[10px] sm:block",
                    !hasHeading && "mt-0",
                  )}
                >
                  <Image
                    src={photo.url}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          )}
          <StoreFaqList sectionId={sectionId} items={data.items} />
        </div>
      </div>
    </section>
  );
}
