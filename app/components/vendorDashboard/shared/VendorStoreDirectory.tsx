import Image from "next/image";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";

/*
  The store's row in the street directory (build notes 8 and 19): its color, its
  logo or initials, its name and the start of its description. The rows above
  and below are only the street around it. Needs the store layer on an
  ancestor.
*/
export default function VendorStoreDirectory({
  name,
  description,
  face,
  initials,
  logoUrl,
  products,
}: {
  name: string;
  description: string;
  face: StoreFaceId;
  initials: string;
  logoUrl: string | null;
  products: string;
}) {
  const faded = "flex h-11 items-center gap-3 rounded-[10px] border border-kerb-line px-3 opacity-50";

  return (
    <div aria-hidden="true" className="flex flex-col gap-2">
      <div className={faded}>
        <span className="h-3 w-1.5 rounded-full bg-kerb-line" />
        <span className="h-3 w-24 rounded-full bg-pavement-deep" />
      </div>
      <div className="flex items-start gap-3 rounded-[10px] border border-store bg-canvas-white p-3">
        <span className="w-1.5 self-stretch rounded-full bg-store" />
        {logoUrl ? (
          <Image src={logoUrl} alt="" width={44} height={44} unoptimized className="size-11 flex-none object-contain" />
        ) : (
          <span className="grid size-11 flex-none place-items-center rounded-[10px] bg-store text-[0.95rem] font-bold text-store-on">
            {initials}
          </span>
        )}
        <span className="flex min-w-0 flex-col gap-1">
          <bdi className="truncate text-[1.05rem] text-store-tx" style={storeNameStyle(face, "productTag")}>
            {name}
          </bdi>
          <bdi className="line-clamp-2 text-[0.82rem] leading-snug text-dusk-ink">{description}</bdi>
          <span className="text-[0.8rem] font-semibold text-night-ink">{products}</span>
        </span>
      </div>
      <div className={faded}>
        <span className="h-3 w-1.5 rounded-full bg-kerb-line" />
        <span className="h-3 w-32 rounded-full bg-pavement-deep" />
      </div>
    </div>
  );
}
