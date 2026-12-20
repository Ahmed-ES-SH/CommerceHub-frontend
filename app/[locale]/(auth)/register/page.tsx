import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RegisterPanel from "@/app/components/auth/register/RegisterPanel";
import AuthPageHead from "@/app/components/auth/shared/AuthPageHead";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

const HEADING_ID = "register-title";

// The account type travels in the address ("?type=vendor"), so the page has
// to read the query before it renders. A navigation into this page may
// therefore wait for the request: the route is opted out of the instant
// validation, like the reset-password page.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/register">): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "register");
  return { title: t.metaTitle, description: t.metaDescription };
}

// Create account (PRD §6.1). The form posts to /bff/auth/register, which signs
// the new account in. "?type=vendor" opens the vendor form. A "?next=" return
// path is kept through the sign-in links.
export default async function RegisterPage({
  params,
  searchParams,
}: PageProps<"/[locale]/register">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const query = await searchParams;
  const t = getTranslations(locale, "register");

  return (
    <main id="main" className="flex-1 pt-8 pb-section lg:pt-10">
      <div className="site-wrap">
        <RegisterPanel
          labelledBy={HEADING_ID}
          heading={<AuthPageHead id={HEADING_ID} title={t.title} />}
          initialType={firstValue(query.type) === "vendor" ? "vendor" : "shopper"}
          next={firstValue(query.next)}
        />
      </div>
    </main>
  );
}
