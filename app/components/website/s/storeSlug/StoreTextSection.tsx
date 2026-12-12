import type { SectionContext } from "@/app/components/website/s/storeSlug/storeSectionRegistry";
import StoreHeading from "@/app/components/website/shared/StoreHeading";
import { storeThemeStyle } from "@/app/helpers/website/storeThemeStyle";
import type { TextSectionProps } from "@/app/lib/website/types";

type StoreTextSectionProps = SectionContext & { data: TextSectionProps };

/*
  About / text section, set like a directory row (DESIGN.md, Store
  Directory): a 2px Night Ink rule, a 10px post in the store's color, the
  vendor's heading in the store's face, and plain-text paragraphs at a
  reading measure. Paragraphs are text nodes, never HTML.
*/
export default function StoreTextSection({ store, sectionId, data }: StoreTextSectionProps) {
  const headingId = `${sectionId}-heading`;
  return (
    <section aria-labelledby={headingId} className="pt-28 first:pt-16 max-sm:pt-21 max-sm:first:pt-12">
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        <div className="grid grid-cols-[10px_minmax(0,0.85fr)_minmax(0,1.15fr)] gap-x-[26px] gap-y-5 border-t-2 border-night-ink pt-9 max-md:grid-cols-[8px_minmax(0,1fr)] max-md:gap-x-[18px]">
          <span aria-hidden="true" className="row-span-1 self-stretch rounded-[3px] bg-store max-md:row-span-2" />
          <StoreHeading store={store} size="section" id={headingId} className="max-w-[14ch] max-md:max-w-[20ch]">
            {data.heading}
          </StoreHeading>
          <div className="max-w-[62ch] space-y-4 text-[1.06rem] max-md:col-start-2 max-sm:text-base">
            {data.paragraphs.map((paragraph, index) => (
              <p key={index}>
                <bdi>{paragraph}</bdi>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
