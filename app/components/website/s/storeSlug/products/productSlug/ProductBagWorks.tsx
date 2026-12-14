import { ReceiptText, ShoppingBag, Truck } from "lucide-react";
import Money from "@/app/components/global/Money";
import { richMessage } from "@/app/helpers/global/richMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreRef } from "@/app/lib/global/catalogTypes";
import { FREE_SHIPPING_MIN_CENTS, SHIPPING_FEE_CENTS } from "@/app/lib/global/shipping";

type Props = { store: StoreRef; locale: Locale };

export default function ProductBagWorks({ store, locale }: Props) {
  const t = getTranslations(locale, "product").bagWorks;
  const facts = [
    {
      key: "packed",
      icon: <ShoppingBag aria-hidden="true" size={22} />,
      text: richMessage(t.packed, { store: <bdi>{store.name}</bdi> }),
    },
    { key: "paid", icon: <ReceiptText aria-hidden="true" size={22} />, text: t.paid },
    { key: "shipping", icon: <Truck aria-hidden="true" size={22} />, text: richMessage(t.shipping, {
      shipping: <Money cents={SHIPPING_FEE_CENTS} locale={locale} />,
      threshold: <Money cents={FREE_SHIPPING_MIN_CENTS} locale={locale} />,
    }) },
  ];

  return (
    <section
      aria-labelledby="bag-works-heading"
      className="flex flex-col justify-center gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white sm:p-8"
    >
      <h2 id="bag-works-heading" className="text-headline font-bold">{t.title}</h2>
      <ul className="flex flex-col gap-4">
        {facts.map(({ key, icon, text }) => (
          <li key={key} className="flex items-center gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink-raised text-marigold">
              {icon}
            </span>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
