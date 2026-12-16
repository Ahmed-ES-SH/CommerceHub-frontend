import Image from "next/image";
import StoreHeading from "@/app/components/global/StoreHeading";
import StoreTextParagraphs from "@/app/components/global/storeSections/StoreTextParagraphs";
import { cn } from "@/app/lib/global/utils";
import type { ImageResource, StoreRef } from "@/app/lib/global/catalogTypes";

type StoreTextWithPhotoProps = {
  store: StoreRef;
  heading: string | null;
  /** Id of the heading, for the section's aria-labelledby. */
  headingId: string;
  paragraphs: string[];
  photo: ImageResource;
  /** The photo at the end of the row; the halves swap in Arabic. */
  imageAtEnd: boolean;
};

/*
  Text and image: the store's own product photo in half the panel, the
  vendor's heading and paragraphs on its tint in the other. The API's
  "left" and "right" are start and end on screen, so the halves mirror in
  Arabic; on a phone the photo always comes first. A body longer than the
  photo makes both halves taller.
*/
export default function StoreTextWithPhoto({
  store,
  heading,
  headingId,
  paragraphs,
  photo,
  imageAtEnd,
}: StoreTextWithPhotoProps) {
  return (
    <div className="grid overflow-hidden rounded-xl bg-store-tint md:grid-cols-2">
      <div className={cn("relative min-h-[240px] md:min-h-[360px]", imageAtEnd && "md:order-2")}>
        <Image
          src={photo.url}
          alt={photo.alt_text}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div
        className={cn(
          "flex flex-col justify-center gap-5 p-9 max-sm:p-6",
          imageAtEnd && "md:order-1",
        )}
      >
        {heading !== null && (
          <StoreHeading store={store} size="section" id={headingId} className="max-w-[20ch]">
            {heading}
          </StoreHeading>
        )}
        <StoreTextParagraphs paragraphs={paragraphs} />
      </div>
    </div>
  );
}
