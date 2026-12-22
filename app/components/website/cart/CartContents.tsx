import LoadError from "@/app/components/global/LoadError";
import CartMoreProducts from "@/app/components/website/cart/CartMoreProducts";
import CartOverview from "@/app/components/website/cart/CartOverview";
import CartProducts from "@/app/components/website/cart/CartProducts";
import CartStoreSections from "@/app/components/website/cart/CartStoreSections";
import { focusCartHeading } from "@/app/helpers/website/cartFocus";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CartPageState } from "@/app/hooks/website/useCartPage";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  page: CartPageState;
  locale: Locale;
  featured: ProductCard[];
};

/** Loading, failed, empty, or the bags. */
export default function CartContents({ page, locale, featured }: Props) {
  const t = useTranslation("cart");
  const { cart, signedOut } = page;

  if (cart.status === "loading") {
    return (
      <p className="rounded-xl bg-canvas-white p-8 text-center text-dusk-ink" role="status">
        {t.loading}
      </p>
    );
  }

  if (cart.status === "failed") {
    return (
      <LoadError
        title={t.failed.title}
        body={t.failed.body}
        tryAgain={t.failed.tryAgain}
        busyLabel={t.failed.retrying}
        onRetry={() => {
          focusCartHeading();
          cart.reload();
        }}
      />
    );
  }

  if (cart.stores.length === 0) {
    return <CartProducts title={t.featuredTitle} products={featured} locale={locale} />;
  }

  return (
    <>
      {cart.stores.length >= 2 && (
        <CartOverview stores={cart.stores} locale={locale} signedOut={signedOut} />
      )}
      <CartStoreSections
        stores={cart.stores}
        lowered={page.lowered}
        locale={locale}
        signedOut={signedOut}
        onChange={page.changeQuantity}
        onRemove={page.removeItem}
      />
      <CartMoreProducts
        featured={featured}
        bagStoreSlugs={cart.stores.map(({ store }) => store.slug)}
        locale={locale}
      />
    </>
  );
}
