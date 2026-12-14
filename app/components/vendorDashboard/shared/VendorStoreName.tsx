import type { VendorStore } from "@/app/lib/dashboard/vendorStore";

/*
  The store's name in the top bar. The name is the seller's own text, so it
  keeps its own direction and its own script.
*/
export default function VendorStoreName({ store }: { store: VendorStore }) {
  return (
    <span className="truncate text-[0.98rem] font-semibold whitespace-nowrap text-canvas-white lg:border-s lg:border-canvas-white/25 lg:ps-4">
      <bdi>{store.name}</bdi>
    </span>
  );
}
