import {
  CircleHelp,
  FileText,
  Image,
  LayoutGrid,
  Mail,
  Megaphone,
  Shapes,
  Star,
  type LucideIcon,
} from "lucide-react";
import type { StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";

/* The icon of each section type in the builder's list (design reference, 19). */
export const landingPageIcons: Record<StoreSectionType, LucideIcon> = {
  hero: Image,
  featured_products: Star,
  product_grid: LayoutGrid,
  categories_grid: Shapes,
  banner: Megaphone,
  text_image: FileText,
  faq: CircleHelp,
  newsletter_cta: Mail,
};
