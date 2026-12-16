import ForgotPasswordForm from "@/app/components/auth/forgot-password/ForgotPasswordForm";
import ResetSteps from "@/app/components/auth/forgot-password/ResetSteps";
import type { Locale } from "@/app/lib/global/locales";

/*
  The forgot-password body: the request card at the start, the three reset
  steps at the end (stacked under the card below 1080px), like the login
  page's two-column shape.
*/
export default function ForgotPasswordPanel({ locale }: { locale: Locale }) {
  return (
    <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,32rem)_minmax(0,30rem)] lg:justify-between">
      <ForgotPasswordForm />
      <ResetSteps locale={locale} />
    </div>
  );
}
