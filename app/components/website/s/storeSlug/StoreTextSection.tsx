import type { SectionContext } from "@/app/components/website/s/storeSlug/storeSectionRegistry";
import StoreTextWithPhoto from "@/app/components/website/s/storeSlug/StoreTextWithPhoto";
import StoreTextWithoutPhoto from "@/app/components/website/s/storeSlug/StoreTextWithoutPhoto";
import { splitParagraphs } from "@/app/helpers/global/splitParagraphs";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { getStoreImage } from "@/app/helpers/website/getStoreImage";
import type { TextImageSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

type StoreTextSectionProps = SectionContext & { data: TextImageSectionProps };

/*
  Text and image: the seller's text with the store's own product photo
  beside it. The photo is optional, so the section picks one of two
  layouts: with a photo the halves share the panel, without one it keeps
  the directory-row look of the built text section.
*/
export default async function StoreTextSection({ store, sectionId, data }: StoreTextSectionProps) {
  const headingId = `${sectionId}-heading`;
  const hasHeading = data.heading !== null;
  const paragraphs = splitParagraphs(data.body);
  const photo = await getStoreImage(store.slug, data.image_key);

  return (
    <section
      aria-labelledby={hasHeading ? headingId : undefined}
      className="pt-28 first:pt-16 max-sm:pt-21 max-sm:first:pt-12"
    >
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        {photo ? (
          <StoreTextWithPhoto
            store={store}
            heading={data.heading}
            headingId={headingId}
            paragraphs={paragraphs}
            photo={photo}
            imageAtEnd={data.image_side === "right"}
          />
        ) : (
          <StoreTextWithoutPhoto
            store={store}
            heading={data.heading}
            headingId={headingId}
            paragraphs={paragraphs}
          />
        )}
      </div>
    </section>
  );
}
