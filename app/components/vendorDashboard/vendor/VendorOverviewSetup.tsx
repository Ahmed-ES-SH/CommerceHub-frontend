import { Check } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import type { VendorOverview } from "@/app/helpers/dashboard/getVendorOverview";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { vendorNavPages } from "@/app/lib/dashboard/vendorNav";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";

/** One step of "Get your store ready". */
type SetupStep = {
  key: string;
  title: string;
  text: string;
  action: string;
  href: string;
  done: boolean;
};

/*
  The steps a store takes before it can sell (build notes 04): the logo, the
  first product and the landing page. The page of the landing page comes
  later, so its step waits with it. A store that is already open has no
  steps left, and a step that is done shows a check and no button.
*/
export default function VendorOverviewSetup({
  locale,
  setup,
  status,
}: {
  locale: Locale;
  setup: VendorOverview["setup"];
  status: VendorOverview["store"]["status"];
}) {
  const t = getTranslations(locale, "vendorOverview").setup;
  const canSetUp = status === "pending" || status === "rejected";
  if (!canSetUp) return null;

  const steps: SetupStep[] = [
    {
      key: "logo",
      title: t.steps.logo.title,
      text: t.steps.logo.text,
      action: t.steps.logo.action,
      href: routes.vendor.settings(locale),
      done: setup.has_logo,
    },
    {
      key: "product",
      title: t.steps.product.title,
      text: t.steps.product.text,
      action: t.steps.product.action,
      href: routes.vendor.newProduct(locale),
      done: setup.has_products,
    },
  ];

  if (vendorNavPages.landingPage) {
    steps.push({
      key: "landingPage",
      title: t.steps.landingPage.title,
      text: t.steps.landingPage.text,
      action: t.steps.landingPage.action,
      href: routes.vendor.landingPage(locale),
      done: setup.has_landing_page,
    });
  }

  if (steps.every((step) => step.done)) return null;

  return (
    <section
      aria-labelledby="setup-heading"
      className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6"
    >
      <h2 id="setup-heading" className="text-[1.25rem] font-bold text-night-ink">
        {t.title}
      </h2>
      <ol className="m-0 flex list-none flex-col gap-4 p-0">
        {steps.map((step) => (
          <li
            key={step.key}
            className="flex items-start gap-4 border-t border-kerb-line pt-4 first:border-t-0 first:pt-0"
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex size-[52px] flex-none items-center justify-center rounded-full border-2",
                step.done ? "border-night-ink bg-night-ink text-marigold" : "border-night-ink",
              )}
            >
              {step.done && <Check className="size-6" focusable="false" />}
            </span>
            <div className="flex flex-col items-start gap-2">
              <p className="text-[1.05rem] font-bold text-night-ink">{step.title}</p>
              <p className="text-[0.95rem] text-dusk-ink">{step.text}</p>
              {step.done ? (
                <span className="sr-only">{t.done}</span>
              ) : (
                <PillLink href={step.href} variant="line" className="min-h-11">
                  {step.action}
                </PillLink>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
