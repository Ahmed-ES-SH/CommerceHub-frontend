import DashboardRoleTag from "@/app/components/global/DashboardRoleTag";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";

/*
  The store's name in the top bar. The name is the seller's own text, so it
  keeps its own direction and its own script. The demo tag follows it, except
  on the narrowest phones, where the name needs the room more.
*/
export default function VendorStoreName({
  store,
  demoLabel,
}: {
  store: VendorStore;
  /** "Demo store", for a visitor who is not signed in. */
  demoLabel: string;
}) {
  return (
    <>
      <span className="truncate text-[0.98rem] font-semibold whitespace-nowrap sm:border-s sm:border-kerb-line sm:ps-4">
        <bdi>{store.name}</bdi>
      </span>
      <DashboardRoleTag demoLabel={demoLabel} className="max-[24rem]:hidden" />
    </>
  );
}
