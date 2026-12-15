import StoreHeading from "@/app/components/global/StoreHeading";
import type { StoreRef } from "@/app/lib/global/catalogTypes";

type StoreSectionHeadProps = {
  store: StoreRef;
  /** Id of the heading, for the section's aria-labelledby. */
  id: string;
  heading: string;
  lede: string | null;
  /**
   * Lets the category grid send focus here after it filters the products.
   * The heading carries the mark the grid looks for.
   */
  focusable?: boolean;
};

/*
  A landing page section's heading row (DESIGN.md, Layout): the vendor's
  heading in the store's face and `tx`, then an optional one-line lede in
  Dusk Ink, 32px above the content. Both are vendor text.
*/
export default function StoreSectionHead({ store, id, heading, lede, focusable }: StoreSectionHeadProps) {
  return (
    <div className="mb-8">
      <StoreHeading
        store={store}
        size="section"
        id={id}
        className="max-w-[22ch]"
        tabIndex={focusable ? -1 : undefined}
        data-store-products-heading={focusable ? true : undefined}
      >
        {heading}
      </StoreHeading>
      {lede && (
        <p className="mt-3 max-w-[54ch] text-dusk-ink">
          <bdi>{lede}</bdi>
        </p>
      )}
    </div>
  );
}
