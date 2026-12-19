import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import type { AdminOrderStoreTile } from "@/app/lib/dashboard/adminTypes";

/* The small tile and the name of the store an order or a product belongs to. The text takes the color around it. */
const PIXELS = { 24: "size-6", 32: "size-8", 48: "size-12" } as const;

export default function AdminOrderStoreLabel({ store, size = 32 }: { store: AdminOrderStoreTile; size?: keyof typeof PIXELS }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <AdminStoreTile store={store} size={size} className={PIXELS[size]} />
      <bdi className="min-w-0 text-[0.92rem] leading-tight font-semibold">{store.name}</bdi>
    </span>
  );
}
