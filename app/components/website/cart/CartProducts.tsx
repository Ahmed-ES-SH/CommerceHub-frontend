import ProductCard from "@/app/components/global/ProductCard";
import type { ProductCard as ProductCardData } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  title: string;
  products: ProductCardData[];
  locale: Locale;
};

export default function CartProducts({ title, products, locale }: Props) {
  const shown = products.slice(0, 4);
  if (!shown.length) return null;

  return (
    <section aria-labelledby="cart-products-heading" className="flex flex-col gap-6">
      <h2 id="cart-products-heading" className="text-tool-title">{title}</h2>
      <div className="grid grid-cols-4 gap-x-[22px] gap-y-7 max-md:grid-cols-2 max-sm:gap-x-3.5 max-sm:gap-y-[22px]">
        {shown.map((product) => <ProductCard key={product.id} product={product} locale={locale} />)}
      </div>
    </section>
  );
}
