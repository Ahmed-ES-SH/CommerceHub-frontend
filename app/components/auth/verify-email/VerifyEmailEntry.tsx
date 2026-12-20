import VerifyEmailForm from "@/app/components/auth/verify-email/VerifyEmailForm";
import SessionWatch from "@/app/components/global/SessionWatch";
import { requireSignedIn } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";

/* Lets a signed-in person in to the code card: a code belongs to the account that asked for it. */
export default async function VerifyEmailEntry({ locale }: { locale: Locale }) {
  const { id, email, email_verified_at } = await requireSignedIn(locale);

  return (
    <div>
      <SessionWatch userId={id} />
      <VerifyEmailForm initialPerson={{ email, email_verified_at }} />
    </div>
  );
}
