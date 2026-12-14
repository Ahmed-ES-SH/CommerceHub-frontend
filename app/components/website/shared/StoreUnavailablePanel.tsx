import { Receipt, ShoppingBag, Truck } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type StoreUnavailablePanelProps = {
  locale: Locale;
};

/*
  The dark panel (DESIGN.md, The Street): what the shopper may already have
  with this store — a paid order, an order that ended unpaid and the items
  in the bag — with a link to My orders.
*/
export default function StoreUnavailablePanel({ locale }: StoreUnavailablePanelProps) {
  const t = getTranslations(locale, "errorPages").storeUnavailable;
  const parts = [
    { Icon: Truck, title: t.paidTitle, body: t.paidBody },
    { Icon: Receipt, title: t.unpaidTitle, body: t.unpaidBody },
    { Icon: ShoppingBag, title: t.cartTitle, body: t.cartBody },
  ];

  return (
    <section
      aria-labelledby="shopped-here-heading"
      className="rounded-2xl bg-night-ink p-10 text-canvas-white max-sm:p-6"
    >
      <h2 id="shopped-here-heading" className="text-headline mb-8">
        {t.shoppedHere}
      </h2>
      <div className="grid grid-cols-3 gap-10 max-md:grid-cols-1">
        {parts.map(({ Icon, title, body }) => (
          <div key={title} className="flex flex-col items-start gap-3">
            <Icon aria-hidden="true" className="size-14 flex-none stroke-[1.7] text-marigold" />
            <h3 className="text-[1.35rem] font-bold">{title}</h3>
            <p className="max-w-[38ch] text-ink-haze">{body}</p>
          </div>
        ))}
      </div>
      <PillLink
        href={routes.myOrders(locale)}
        className="mt-8 h-11 border-canvas-white text-canvas-white hover:bg-canvas-white hover:text-night-ink max-sm:w-full"
      >
        {t.seeMyOrders}
      </PillLink>
    </section>
  );
}
