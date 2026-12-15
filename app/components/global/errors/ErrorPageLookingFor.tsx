import Link from "next/link";
import { ClipboardList, ShoppingBag } from "lucide-react";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { Messages } from "@/app/lib/global/translations";

type ErrorPageLookingForProps = {
  locale: Locale;
  texts: Messages["errorPages"]["lookingFor"];
};

const pillOnNight =
  "mt-2 inline-flex min-h-11 items-center justify-center rounded-full border-2 border-canvas-white px-7 font-bold text-canvas-white no-underline hover:bg-canvas-white hover:text-night-ink";

/*
  The dark panel (DESIGN.md, The Street): what the visitor may already have
  with the platform, an order and a cart. My orders asks a visitor who is
  not signed in to sign in first.
*/
export default function ErrorPageLookingFor({ locale, texts }: ErrorPageLookingForProps) {
  return (
    <section aria-labelledby="looking-for-heading" className="rounded-2xl bg-night-ink p-10 text-canvas-white max-sm:p-6">
      <h2 id="looking-for-heading" className="text-headline mb-8">
        {texts.title}
      </h2>
      <div className="grid grid-cols-2 gap-10 max-md:grid-cols-1">
        <div className="flex flex-col items-start gap-3">
          <ClipboardList aria-hidden="true" className="size-14 flex-none stroke-[1.7] text-marigold" />
          <h3 className="text-[1.35rem] font-bold">{texts.orderTitle}</h3>
          <p className="max-w-[38ch] text-ink-haze">{texts.orderBody}</p>
          <Link href={routes.myOrders(locale)} className={pillOnNight}>
            {texts.orderAction}
          </Link>
        </div>
        <div className="flex flex-col items-start gap-3">
          <ShoppingBag aria-hidden="true" className="size-14 flex-none stroke-[1.7] text-marigold" />
          <h3 className="text-[1.35rem] font-bold">{texts.cartTitle}</h3>
          <p className="max-w-[38ch] text-ink-haze">{texts.cartBody}</p>
          <Link href={routes.cart(locale)} className={pillOnNight}>
            {texts.cartAction}
          </Link>
        </div>
      </div>
    </section>
  );
}
