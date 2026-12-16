import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ResetPasswordPanel from "@/app/components/auth/reset-password/ResetPasswordPanel";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

export async function generateMetadata({ params }: PageProps<"/[locale]/reset-password">): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "resetPassword");
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    // A reset link belongs to one person and works once: no index, no referrer.
    robots: { index: false, follow: false },
    referrer: "no-referrer",
  };
}

// The token travels in the address, so a navigation into this page may wait
// for the request: the route is opted out of the instant validation.
export const instant = false;

// Set a new password (build notes 17). UI only: the link is checked and the
// password is saved by the sample helpers; no request is sent and no session
// changes. Wiring it to the BFF is a later task.
export default async function ResetPasswordPage({
  params,
  searchParams,
}: PageProps<"/[locale]/reset-password">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const query = await searchParams;

  return (
    <main id="main" className="flex-1 pt-12 pb-section max-sm:pt-8">
      <div className="site-wrap">
        <TranslationsProvider messages={pickMessages(locale, ["resetPassword"])}>
          <ResetPasswordPanel
            locale={locale}
            email={firstValue(query.email)}
            token={firstValue(query.token)}
            scenario={getMockScenario(query)}
          />
        </TranslationsProvider>
      </div>
    </main>
  );
}
