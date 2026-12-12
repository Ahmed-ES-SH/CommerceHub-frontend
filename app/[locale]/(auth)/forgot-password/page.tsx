import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ForgotPasswordPanel from "@/app/components/auth/forgot-password/ForgotPasswordPanel";
import AuthPageHead from "@/app/components/auth/shared/AuthPageHead";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

const HEADING_ID = "forgot-password-title";

export async function generateMetadata({ params }: PageProps<"/[locale]/forgot-password">): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "auth").forgotPassword;
  return { title: t.metaTitle, description: t.metaDescription };
}

// Forgot password. UI only: a valid email shows the sent view; no request is
// sent and no session changes. Wiring it to the BFF is a later task.
export default async function ForgotPasswordPage({ params }: PageProps<"/[locale]/forgot-password">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = getTranslations(locale, "auth").forgotPassword;

  return (
    <main id="main" className="flex-1 pt-16 pb-24 max-sm:pt-10 max-sm:pb-16">
      <div className="site-wrap">
        <ForgotPasswordPanel
          locale={locale}
          headingId={HEADING_ID}
          heading={<AuthPageHead id={HEADING_ID} title={t.title} lede={t.lede} />}
        />
      </div>
    </main>
  );
}
