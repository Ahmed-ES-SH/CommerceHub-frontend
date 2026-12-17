"use client";

import LandingPageTextField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageTextField";
import { cleanButtonLink } from "@/app/helpers/dashboard/cleanButtonLink";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormFields } from "@/app/lib/dashboard/landingPageForm";

/** The address the notes show; not a link the seller can follow. */
const EXAMPLE_PATH = "/s/copper-kettle/products/seconds-mug";

type ButtonChange = { cta_label?: string; cta_href?: string };

/*
  The optional button of a hero or a banner (build notes 19, "Buttons and
  links"). A pasted CommerceHub link is shortened to its path when the
  seller leaves the field.
*/
export default function LandingPageButtonFields({
  form,
  label,
  href,
  labelLimit,
  onChange,
}: {
  form: SectionFormFields;
  label: string | null;
  href: string | null;
  labelLimit: number;
  onChange: (change: ButtonChange) => void;
}) {
  const t = useTranslation("landingPage.fields");

  function tidyLink() {
    if (!href) return;
    const cleaned = cleanButtonLink(href, window.location.host);
    if (cleaned !== href) onChange({ cta_href: cleaned });
  }

  return (
    <>
      <LandingPageTextField
        form={form}
        field="cta_label"
        label={t.buttonLabelOptional}
        value={label}
        limit={labelLimit}
        onChange={(value) => onChange({ cta_label: value })}
      />
      <LandingPageTextField
        form={form}
        field="cta_href"
        label={t.buttonLinkOptional}
        value={href}
        path
        hint={richMessage(t.buttonLinkHint, {
          example: (
            <span dir="ltr" className="inline-block max-w-full wrap-anywhere">
              {EXAMPLE_PATH}
            </span>
          ),
        })}
        onChange={(value) => onChange({ cta_href: value })}
        onLeave={tidyLink}
      />
    </>
  );
}
