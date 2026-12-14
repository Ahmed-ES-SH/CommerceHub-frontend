import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import type { AccountPhoto } from "@/app/lib/dashboard/accountTypes";
import { cn } from "@/app/lib/global/utils";

/*
  Build notes 17: up to six photos. With fewer, the photos are fewer and
  larger, so the grid has as many columns as there are photos, up to three
  (four make two rows of two).
*/
function columnsFor(count: number): string {
  if (count <= 1) return "grid-cols-1";
  if (count === 2 || count === 4) return "grid-cols-2";
  return "grid-cols-3";
}

export default function AccountOrdersPhotos({ photos }: { photos: AccountPhoto[] }) {
  return (
    <ul className={cn("m-0 grid list-none gap-2.5 p-0", columnsFor(photos.length))}>
      {photos.map((photo) => (
        <li
          key={photo.id}
          className="relative aspect-square overflow-hidden rounded-lg bg-ink-raised"
        >
          {photo.url ? (
            <Image
              src={photo.url}
              alt={photo.alt}
              fill
              sizes="(min-width: 1080px) 120px, 30vw"
              className="object-cover"
            />
          ) : (
            <span className="grid h-full place-items-center bg-canvas-white">
              <ProductIcon name={photo.icon} className="size-1/2 text-night-ink" />
              <span className="sr-only">{photo.alt}</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
