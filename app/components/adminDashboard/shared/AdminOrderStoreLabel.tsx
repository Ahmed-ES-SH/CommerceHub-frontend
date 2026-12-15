import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import type { AdminOrderStoreTile } from "@/app/lib/dashboard/adminTypes";

/* The small tile and the name of the store an order or a product belongs to. The text takes the color around it. */
export default function AdminOrderStoreLabel({ store }: { store: AdminOrderStoreTile }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <AdminStoreTile store={store} className="size-8 text-[0.78rem] font-bold" />
      <bdi className="min-w-0 text-[0.92rem] leading-tight font-semibold">{store.name}</bdi>
    </span>
  );
}
