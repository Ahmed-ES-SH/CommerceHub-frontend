import type { SectionContext } from "@/app/components/global/storeSections/storeSectionRegistry";
import StoreTextWithPhoto from "@/app/components/global/storeSections/StoreTextWithPhoto";
import StoreTextWithoutPhoto from "@/app/components/global/storeSections/StoreTextWithoutPhoto";
import { splitParagraphs } from "@/app/helpers/global/splitParagraphs";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { TextImageSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";

type StoreTextSectionProps = SectionContext & { data: TextImageSectionProps; pageData: StorePageData };

/*
  Text and image: the seller's text with one of the store's own product
  photos beside it. The photo is optional, so the section picks one of two
  layouts: with a photo the halves share the panel, without one it keeps
  the directory-row look of the built text section. A photo key that names
  none of the store's photos is the layout without a photo.
*/
export default function StoreTextSection({ store, sectionId, data, pageData }: StoreTextSectionProps) {
  const headingId = `${sectionId}-heading`;
  const hasHeading = data.heading !== null;
  const paragraphs = splitParagraphs(data.body);
  const photo = pageData.photos.find((candidate) => candidate.id === data.image_key) ?? null;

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
