import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { AdminStoreRow } from "@/app/lib/dashboard/adminTypes";
import { cn } from "@/app/lib/global/utils";

/* The shopfront of a waiting store at row size: the initials on the fascia and the shutter down. */
export default function AdminOverviewSmallFront({
  store,
  className,
}: {
  store: Pick<AdminStoreRow, "initials" | "theme">;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      style={storeThemeStyle(store.theme)}
      className={cn("flex h-20 w-[4.5rem] flex-none flex-col", className)}
    >
      <span className="grid h-7 place-items-center rounded-t-md bg-store font-heading text-[0.85rem] font-extrabold text-store-on">
        {store.initials}
      </span>
      <span className="flex-1 border-x-4 border-store bg-store-tint">
        <span className="shutter-slats block h-[62%]" />
      </span>
      <span className="h-1.5 rounded-[3px] bg-kerb-deep" />
    </div>
  );
}
