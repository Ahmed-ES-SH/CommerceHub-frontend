import type { ComponentProps } from "react";
import AdminOrderPhoto from "@/app/components/adminDashboard/shared/AdminOrderPhoto";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";

export default function AdminFeaturedPhoto({
  product,
  size,
}: {
  product: AdminFeaturedProduct;
  size: ComponentProps<typeof AdminOrderPhoto>["size"];
}) {
  return (
    <AdminOrderPhoto
      product={{ product_name: product.name, icon: product.icon, image: product.image }}
      size={size}
    />
  );
}
