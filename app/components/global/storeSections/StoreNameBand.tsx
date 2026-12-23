import StoreBandLogo from "@/app/components/global/StoreBandLogo";
import StoreName from "@/app/components/global/StoreName";
import { storeNameSizes } from "@/app/helpers/global/storeNameSizes";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

type StoreNameBandProps = {
  store: StoreCard;
  /** The store's product count, already translated and counted. */
  countLabel: string;
};

/*
  The storefront's fascia: the store's logo when it has one, and its name in
  its own face (the page's h1) on a band of its color, with its product count
  at the end. StoreHeader draws it above the glass; the page builder preview
  draws the same band.
*/
export default function StoreNameBand({ store, countLabel }: StoreNameBandProps) {
  return (
    <div className="flex min-h-[84px] items-center gap-5 rounded-t-lg bg-store px-6 py-3 text-store-on max-sm:min-h-16 max-sm:px-4">
      <div className="flex min-w-0 items-center gap-3">
        <StoreBandLogo logo={store.logo} />
        <h1 className="min-w-0">
          <StoreName
            store={store}
            role="directory"
            style={storeNameSizes(store.theme.face, "directory", "directoryCompact")}
            className="block text-(length:--name-lg) max-sm:text-(length:--name-sm)"
          />
        </h1>
      </div>
      <span className="tnum ms-auto shrink-0 text-[0.9rem] opacity-85">{countLabel}</span>
    </div>
  );
}
