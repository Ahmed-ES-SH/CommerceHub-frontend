import StorePhoto from "@/app/components/global/StorePhoto";
import type { CategoryRef, StoreHeroImage } from "@/app/lib/global/catalogTypes";
import { directoryPhoto } from "@/app/lib/global/directoryPhoto";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";

type VendorStoreDirectoryProps = {
  name: string;
  description: string;
  /** The store's main color, as chosen. */
  color: string;
  face: StoreFaceId;
  photo: Pick<StoreHeroImage, "url" | "is_stand_in"> | null;
  logoUrl: string | null;
  /** Its line icon stands in for the photo and the logo; a new store has none yet. */
  category?: Pick<CategoryRef, "slug">;
  /** "8 products"; left out for a store that has none yet. */
  products?: string;
};

/*
  The store's row in the street directory, as shoppers see it (DESIGN.md,
  Store Directory): its post, its photo, its name, its description and its
  count, without the "Visit" button. Needs the store layer on an ancestor.
*/
export default function VendorStoreDirectory({
  name,
  description,
  color,
  face,
  photo,
  logoUrl,
  category,
  products,
}: VendorStoreDirectoryProps) {
  const store = {
    theme: { primary_color: color },
    hero_image: photo,
    logo: logoUrl ? { urls: logoUrl } : null,
    category,
  };

  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-3.5 rounded-[14px] border border-kerb-line bg-canvas-white p-3 text-night-ink"
    >
      <span className="w-2.5 flex-none self-stretch rounded-[3px] bg-store" />
      <StorePhoto store={store} size={96} className={directoryPhoto} />
      <span className="flex min-w-0 flex-col gap-1">
        <bdi className="wrap-anywhere text-store-tx" style={storeNameStyle(face, "phoneStrip")}>
          {name}
        </bdi>
        {description && (
          <bdi className="line-clamp-2 text-[0.85rem] leading-snug text-dusk-ink">{description}</bdi>
        )}
        {products && <span className="tnum text-[0.85rem] text-dusk-ink">{products}</span>}
      </span>
    </div>
  );
}
