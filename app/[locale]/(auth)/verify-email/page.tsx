import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VerifyEmailPanel from "@/app/components/auth/verify-email/VerifyEmailPanel";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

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

  return (
    <main id="main" className="flex min-h-screen flex-1 flex-col justify-center pt-12 pb-section max-sm:pt-8">
      <div className="site-wrap">
        <VerifyEmailPanel locale={locale} />
      </div>
    </main>
  );
}
