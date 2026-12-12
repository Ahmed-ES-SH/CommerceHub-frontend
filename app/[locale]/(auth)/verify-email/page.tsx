import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AuthPageHead from "@/app/components/auth/shared/AuthPageHead";
import VerifyEmailPanel from "@/app/components/auth/verify-email/VerifyEmailPanel";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

const HEADING_ID = "verify-email-title";

export async function generateMetadata({ params }: PageProps<"/[locale]/verify-email">): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "auth").verifyEmail;
  return { title: t.metaTitle, description: t.metaDescription };
}

// Verify email. UI only: six digits show the verified view; no request is
// sent and no session changes. Wiring it to the BFF is a later task.
export default async function VerifyEmailPage({ params }: PageProps<"/[locale]/verify-email">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = getTranslations(locale, "auth").verifyEmail;

  return (
    <main id="main" className="flex-1 pt-16 pb-24 max-sm:pt-10 max-sm:pb-16">
      <div className="site-wrap">
        <VerifyEmailPanel
          locale={locale}
          headingId={HEADING_ID}
          heading={<AuthPageHead id={HEADING_ID} title={t.title} lede={t.lede} />}
        />
      </div>
    </main>
  );
}
