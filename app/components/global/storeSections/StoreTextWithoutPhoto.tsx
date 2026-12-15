import StoreHeading from "@/app/components/global/StoreHeading";
import StoreTextParagraphs from "@/app/components/global/storeSections/StoreTextParagraphs";
import { cn } from "@/app/lib/global/utils";
import type { StoreRef } from "@/app/lib/global/catalogTypes";

type StoreTextWithoutPhotoProps = {
  store: StoreRef;
  heading: string | null;
  /** Id of the heading, for the section's aria-labelledby. */
  headingId: string;
  paragraphs: string[];
};

/*
  Text without a photo: the directory-row look the built section has — a
  2px Night Ink rule, a 10px post in the store's color, the heading beside
  the paragraphs.
*/
export default function StoreTextWithoutPhoto({
  store,
  heading,
  headingId,
  paragraphs,
}: StoreTextWithoutPhotoProps) {
  const hasHeading = heading !== null;

  return (
    <div
      className={cn(
        "grid gap-y-5 border-t-2 border-night-ink pt-9",
        hasHeading
          ? "grid-cols-[10px_minmax(0,0.85fr)_minmax(0,1.15fr)] gap-x-[26px] max-md:grid-cols-[8px_minmax(0,1fr)] max-md:gap-x-[18px]"
          : "grid-cols-[10px_minmax(0,1fr)] gap-x-[26px]",
      )}
    >
      <span
        aria-hidden="true"
        className={cn("self-stretch rounded-[3px] bg-store", hasHeading && "max-md:row-span-2")}
      />
      {hasHeading && (
        <StoreHeading store={store} size="section" id={headingId} className="max-w-[14ch] max-md:max-w-[20ch]">
          {heading}
        </StoreHeading>
      )}
      <div className={cn(hasHeading && "max-md:col-start-2")}>
        <StoreTextParagraphs paragraphs={paragraphs} />
      </div>
    </div>
  );
}
