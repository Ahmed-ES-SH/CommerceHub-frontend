import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { AdminStore } from "@/app/lib/dashboard/adminTypes";
import { cn } from "@/app/lib/global/utils";

/* A store's initials in its own colors. The name always stands next to it. The caller sets the size and the text. */
export default function AdminStoreTile({
  store,
  className,
}: {
  store: Pick<AdminStore, "initials" | "theme">;
  className: string;
}) {
  return (
    <span
      aria-hidden="true"
      style={storeThemeStyle(store.theme)}
      className={cn("grid flex-none place-items-center rounded-[10px] bg-store text-store-on", className)}
    >
      {store.initials}
    </span>
  );
}
