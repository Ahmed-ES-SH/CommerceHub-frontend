import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ForgotPasswordPanel from "@/app/components/auth/forgot-password/ForgotPasswordPanel";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

export async function generateMetadata({ params }: PageProps<"/[locale]/forgot-password">): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "auth").forgotPassword;
  return { title: t.metaTitle, description: t.metaDescription };
}

// Forgot password. The form posts to /bff/auth/forgot-password, which answers
// the same whether or not the address has an account.
export default async function ForgotPasswordPage({ params }: PageProps<"/[locale]/forgot-password">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <main id="main" className="flex min-h-screen flex-1 flex-col justify-center pt-12 pb-section max-sm:pt-8">
      <div className="site-wrap">
        <ForgotPasswordPanel locale={locale} />
      </div>
    </main>
  );
}
