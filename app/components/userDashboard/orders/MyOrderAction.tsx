import PillLink from "@/app/components/global/PillLink";
import MyOrderPayBy from "@/app/components/userDashboard/orders/MyOrderPayBy";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { MyOrder } from "@/app/helpers/dashboard/getMyOrders";
import type { Locale } from "@/app/lib/global/locales";
import { pillButton } from "@/app/lib/global/pillButton";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

type MyOrderActionProps = { order: MyOrder; locale: Locale };

/*
  Build notes 18: a pending payment gets "Pay before", a marigold "Continue
  payment" and an outlined "Go to cart". Every other order shows the "See
  order" face; the window's own link is what a finger actually opens.
*/
export default function MyOrderAction({ order, locale }: MyOrderActionProps) {
  const t = getTranslations(locale, "myOrders");
  const pendingUntil = order.status === "pending_payment" ? order.reserved_until : null;

  if (!pendingUntil) {
    return (
      <span aria-hidden="true" className={cn(pillButton({ variant: "line" }), "min-h-11 w-full")}>
        {t.seeOrder}
      </span>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[0.9rem] font-semibold">
        {richMessage(t.payBefore, {
          time: <MyOrderPayBy iso={pendingUntil} locale={locale} />,
        })}
      </p>
      <PillLink
        variant="accent"
        href={routes.checkout(locale, order.store.slug)}
        className="pointer-events-auto relative z-10 min-h-11 w-full max-sm:px-2 max-sm:text-[0.82rem]"
      >
        {t.continuePayment}
      </PillLink>
      <PillLink
        variant="line"
        href={routes.cart(locale)}
        className="pointer-events-auto relative z-10 min-h-11 w-full max-sm:px-2 max-sm:text-[0.82rem]"
      >
        {t.goToCart}
      </PillLink>
    </div>
  );
}
