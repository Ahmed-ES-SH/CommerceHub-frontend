import Image from "next/image";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { AdminTopStore } from "@/app/lib/dashboard/adminOverviewTypes";
import { cn } from "@/app/lib/global/utils";

/* A product photo of the store, or its tint with its initials. The name stands beside it, so it needs no text. */
export default function AdminOverviewStorePhoto({
  store,
  beside,
}: {
  store: Pick<AdminTopStore, "photo" | "theme" | "initials">;
  /** The photo stays a square beside the text on wide screens too. */
  beside: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      style={storeThemeStyle(store.theme)}
      className={cn(
        "relative grid size-20 flex-none place-items-center overflow-hidden rounded-lg bg-store-tint font-heading text-[1.7rem] font-extrabold text-store-tx",
        beside ? "md:size-24 xl:size-[140px]" : "md:h-[200px] md:w-full",
      )}
    >
      {store.photo ? (
        <Image
          src={store.photo.url}
          alt=""
          fill
          sizes={beside ? "(min-width: 80rem) 140px, 96px" : "(min-width: 48rem) 33vw, 80px"}
          className="object-cover"
        />
      ) : (
        store.initials
      )}
    </div>
  );
}
