"use client";

import Link from "next/link";
import LandingPageTextField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageTextField";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormProps } from "@/app/lib/dashboard/landingPageForm";
import { routes } from "@/app/lib/global/routes";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

const limits = storeSectionLimits.newsletter_cta;

/*
  The fields of a Newsletter (build notes 19), and the agreement the seller
  can't change. It is the storefront's own text, so both always match.
*/
export default function LandingPageNewsletterForm({
  form,
  data,
  storeName,
  onChange,
}: SectionFormProps<"newsletter_cta"> & { storeName: string }) {
  const t = useTranslation("landingPage.fields");
  const newsletter = useTranslation("landingPage.newsletter");
  const agreement = useTranslation("storefront.newsletter.consent");
  const locale = useLocale();

  return (
    <>
      <LandingPageTextField
        form={form}
        field="heading"
        label={t.heading}
        value={data.heading}
        limit={limits.heading}
        onChange={(heading) => onChange({ heading })}
      />
      <LandingPageTextField
        form={form}
        field="body"
        label={t.text}
        value={data.body}
        limit={limits.body}
        multiline
        onChange={(body) => onChange({ body })}
      />
      <LandingPageTextField
        form={form}
        field="button_label"
        label={t.buttonLabel}
        value={data.button_label}
        limit={limits.button_label}
        onChange={(button_label) => onChange({ button_label })}
      />
      <div className="flex flex-col items-start gap-1">
        <p className="m-0 text-[0.9rem] text-dusk-ink">
          {richMessage(newsletter.agreement, {
            agreement: richMessage(agreement, { store: <bdi>{storeName}</bdi> }),
          })}
        </p>
        <Link
          href={routes.vendor.subscribers(locale)}
          className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
        >
          {newsletter.subscribers}
        </Link>
      </div>
    </>
  );
}
