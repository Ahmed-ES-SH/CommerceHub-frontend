import PillLink from "@/app/components/global/PillLink";
import MyOrderPayBy from "@/app/components/userDashboard/orders/MyOrderPayBy";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { MyOrder } from "@/app/lib/dashboard/orderListTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type MyOrderActionProps = { order: MyOrder; locale: Locale };

const interactive = "pointer-events-auto relative z-10 min-h-11";

/*
  A pending payment gets the deadline, a marigold "Continue payment" to the
  order's own payment page and an outlined "Go to cart". Without a payment
  page there is nothing to continue, and the window says so.
*/
export default function MyOrderAction({ order, locale }: MyOrderActionProps) {
  const t = getTranslations(locale, "myOrders");

  if (order.status !== "pending_payment") return null;

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      {order.checkout_url ? (
        <>
          {order.reserved_until && (
            <p className="text-[0.88rem] font-semibold">
              {richMessage(t.payBefore, {
                time: <MyOrderPayBy iso={order.reserved_until} locale={locale} />,
              })}
            </p>
          )}
          <PillLink variant="accent" href={order.checkout_url} className={interactive}>
            {t.continuePayment}
          </PillLink>
        </>
      ) : (
        <p className="text-[0.88rem] font-semibold">{t.paymentClosed}</p>
      )}
      <PillLink variant="line" href={routes.cart(locale)} className={interactive}>
        {t.goToCart}
      </PillLink>
    </div>
  );
}
