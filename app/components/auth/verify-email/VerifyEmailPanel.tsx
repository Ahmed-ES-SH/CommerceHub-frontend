import type { ReactNode } from "react";
import VerifyEmailForm from "@/app/components/auth/verify-email/VerifyEmailForm";
import VerifySteps from "@/app/components/auth/verify-email/VerifySteps";
import type { Locale } from "@/app/lib/global/locales";

type VerifyEmailPanelProps = {
  locale: Locale;
  /** The page heading, rendered on the server and placed above the card. */
  heading: ReactNode;
  headingId: string;
};

/*
  The verify-email body: the code card at the start, the three verification
  steps at the end (stacked under the card below 1080px), like the
  forgot-password page's two-column shape.
*/
export default function VerifyEmailPanel({ locale, heading, headingId }: VerifyEmailPanelProps) {
  return (
    <div className="grid items-start gap-x-16 gap-y-16 lg:grid-cols-[minmax(0,32rem)_minmax(0,30rem)] lg:justify-between">
      <div>
        {heading}
        <VerifyEmailForm labelledBy={headingId} />
      </div>
      <VerifySteps locale={locale} />
    </div>
  );
}
