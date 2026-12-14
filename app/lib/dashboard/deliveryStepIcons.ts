import { Contrast, Package, PackageCheck, Truck, type LucideIcon } from "lucide-react";
import type { FulfillmentStatus } from "@/app/lib/global/orderTypes";

/* The icon of each delivery step, where the seller's pages draw the steps themselves. */
export const deliveryStepIcons: Record<FulfillmentStatus, LucideIcon> = {
  unfulfilled: Package,
  processing: Contrast,
  shipped: Truck,
  delivered: PackageCheck,
};
