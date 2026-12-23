import StorePhoto from "@/app/components/global/StorePhoto";
import type { AdminStoreLook, AdminStorePicture } from "@/app/lib/dashboard/adminTypes";
import { cn } from "@/app/lib/global/utils";

/* A store's photo, logo or category icon. The name always stands next to it. The caller sets the size. */
export default function AdminStoreTile({
  store,
  size,
  className,
}: {
  store: AdminStoreLook & Partial<AdminStorePicture>;
  size: number;
  className: string;
}) {
  return <StorePhoto store={store} size={size} className={cn("rounded-[10px]", className)} />;
}
