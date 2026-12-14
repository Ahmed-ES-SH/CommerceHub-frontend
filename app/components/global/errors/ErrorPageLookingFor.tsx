import Link from "next/link";
import { ClipboardList, ShoppingBag } from "lucide-react";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type ErrorPageLookingForProps = {
  locale: Locale;
  /** The headline of the panel. */
  title: string;
  /** The order card. Its button waits for the My orders page. */
  order: { title: string; body: string };
  /** The cart card, with the way to the cart. */
  cart: { title: string; body: string; action: string };
};

/*
  The dark panel (DESIGN.md, The Street): what the visitor may already have
  with the platform, an order and a cart. The order card waits for the My
  orders page, so it carries no button yet.
*/
export default function ErrorPageLookingFor({ locale, title, order, cart }: ErrorPageLookingForProps) {
  return (
    <section aria-labelledby="looking-for-heading" className="rounded-2xl bg-night-ink p-10 text-canvas-white max-sm:p-6">
      <h2 id="looking-for-heading" className="text-headline mb-8">
        {title}
      </h2>
      <div className="grid grid-cols-2 gap-10 max-md:grid-cols-1">
        <div className="flex flex-col items-start gap-3">
          <ClipboardList aria-hidden="true" className="size-14 flex-none stroke-[1.7] text-marigold" />
          <h3 className="text-[1.35rem] font-bold">{order.title}</h3>
          <p className="max-w-[38ch] text-ink-haze">{order.body}</p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <ShoppingBag aria-hidden="true" className="size-14 flex-none stroke-[1.7] text-marigold" />
          <h3 className="text-[1.35rem] font-bold">{cart.title}</h3>
          <p className="max-w-[38ch] text-ink-haze">{cart.body}</p>
          <Link
            href={routes.cart(locale)}
            className="mt-2 inline-flex min-h-11 items-center justify-center rounded-full border-2 border-canvas-white px-7 font-bold text-canvas-white no-underline hover:bg-canvas-white hover:text-night-ink"
          >
            {cart.action}
          </Link>
        </div>
      </div>
    </section>
  );
}
