import CheckoutUnavailableState from "@/app/components/website/checkout/storeSlug/CheckoutUnavailableState";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export default function CheckoutUnavailable({
  locale,
  storeName,
}: {
  locale: Locale;
  storeName: string;
}) {
  const t = getTranslations(locale, "checkout");
  return (
    <main id="main" className="flex-1">
      <header className="awning focus-on-dark py-8">
        <div className="site-wrap">
          <h1 className="text-headline text-canvas-white sm:text-display">
            {richMessage(t.unavailableTitle, { store: <bdi>{storeName}</bdi> })}
          </h1>
        </div>
      </header>
      <section className="site-wrap py-8 sm:py-12">
        <CheckoutUnavailableState backHref={routes.cart(locale)} />
      </section>
    </main>
  );
}
