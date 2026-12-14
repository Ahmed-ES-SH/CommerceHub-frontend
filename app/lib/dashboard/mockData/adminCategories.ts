import { categories } from "@/app/lib/global/mockData/categories";
import { mockProducts } from "@/app/lib/global/mockData";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

const arabicNames: Record<string, string> = {
  clothing: "ملابس",
  knitwear: "ملابس صوفية",
  "hats-and-scarves": "قبعات وأوشحة",
  "socks-and-gloves": "جوارب وقفازات",
  "food-and-drink": "مأكولات ومشروبات",
  tea: "شاي",
  teaware: "أدوات الشاي",
  "home-and-kitchen": "المنزل والمطبخ",
  "mugs-and-cups": "أكواب وفناجين",
  "bowls-and-plates": "أوعية وأطباق",
  "home-decor": "ديكور المنزل",
  stationery: "قرطاسية",
  notebooks: "دفاتر",
  "pens-and-pencils": "أقلام",
  desk: "لوازم المكتب",
  electronics: "إلكترونيات",
  "cables-and-chargers": "كابلات وشواحن",
  "desk-tech": "تقنيات المكتب",
  audio: "صوتيات",
  garden: "الحديقة",
  houseplants: "نباتات منزلية",
  "garden-tools": "أدوات الحديقة",
};

const hiddenAdminCategory: AdminCategory = {
  id: "44",
  slug: "archived-stationery",
  name: "Archived stationery",
  name_ar: "قرطاسية مؤرشفة",
  parent_id: "4",
  is_active: false,
  product_count: 0,
  children: [],
};

function productsIn(slug: string): number {
  return mockProducts.filter((product) => product.category?.slug === slug).length;
}

function arabicName(slug: string): string {
  const translated = arabicNames[slug];
  if (!translated) throw new Error(`Missing Arabic category name: ${slug}`);
  return translated;
}

function categoryRecord(category: (typeof categories)[number]): AdminCategory {
  const children: AdminCategory[] = category.children.map((child) => ({
    id: child.id,
    slug: child.slug,
    name: child.name,
    name_ar: arabicName(child.slug),
    parent_id: category.id,
    is_active: true,
    product_count: productsIn(child.slug),
    children: [],
  }));
  if (category.slug === "stationery") children.push(hiddenAdminCategory);
  return {
    id: category.id,
    slug: category.slug,
    name: category.name,
    name_ar: arabicName(category.slug),
    parent_id: null,
    is_active: true,
    product_count: children.reduce((total, child) => total + child.product_count, 0),
    children,
  };
}

export const adminCategories: AdminCategory[] = categories.map(categoryRecord);
