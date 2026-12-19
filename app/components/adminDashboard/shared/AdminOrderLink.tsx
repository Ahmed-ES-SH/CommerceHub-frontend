import Link from "next/link";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/** The one order-number link of the admin lists and record pages. */
export default function AdminOrderLink({
  locale,
  number,
  scenario,
  onDark = false,
  className,
}: {
  locale: Locale;
  number: string;
  scenario: string;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={withScenario(routes.admin.order(locale, number), scenario)}
      className={cn(
        "inline-flex min-h-11 items-center font-semibold hover:underline",
        onDark ? "text-canvas-white" : "text-awning-cobalt",
        className,
      )}
    >
      <bdi dir="ltr" className="tnum">{number}</bdi>
    </Link>
  );
}
