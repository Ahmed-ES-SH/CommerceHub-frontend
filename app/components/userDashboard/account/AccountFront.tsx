import StoreName from "@/app/components/global/StoreName";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { StoreTheme } from "@/app/lib/global/catalogTypes";
import { cn } from "@/app/lib/global/utils";

type AccountFrontProps = {
  theme: StoreTheme;
  /** The store's name on its fascia; the sample fronts have none. */
  name?: string;
  /** The words on the shutter. Without them the glass stands open. */
  shutterLabel?: string;
  className?: string;
};

/*
  A shopfront for the Open-a-store panel: the fascia in the store's color
  and its own lettering, the glass, and either the shutter still down with
  its words or no shutter at all (an open store). Decorative: the panel's
  text already says everything it shows.
*/
export default function AccountFront({ theme, name, shutterLabel, className }: AccountFrontProps) {
  return (
    <div
      aria-hidden="true"
      style={storeThemeStyle(theme)}
      className={cn("flex h-full min-h-0 flex-col", className)}
    >
      <div className="flex h-10 shrink-0 items-center justify-center overflow-hidden rounded-t-lg bg-store px-2 text-store-on">
        {name && (
          <StoreName store={{ slug: "", name, theme }} role="fascia" className="block truncate" />
        )}
      </div>
      <div className="relative flex-1 overflow-hidden border-x-8 border-store bg-store-tint">
        <div className="glass-reflection pointer-events-none absolute inset-0 z-2" />
        {shutterLabel && (
          <div className="shutter-slats absolute inset-x-0 top-0 z-3 grid h-2/3 place-items-center overflow-hidden px-2">
            <span className="rounded-md bg-night-ink px-2.5 py-1 text-center text-[0.75rem] leading-tight font-bold text-canvas-white">
              {shutterLabel}
            </span>
            <span className="absolute inset-x-0 bottom-0 h-1 bg-[color-mix(in_oklab,var(--store-c)_40%,var(--night-ink))]" />
          </div>
        )}
      </div>
    </div>
  );
}
