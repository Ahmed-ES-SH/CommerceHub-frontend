import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LoginPanel from "@/app/components/auth/login/LoginPanel";
import { getStores } from "@/app/helpers/website/getStores";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { demoAccounts } from "@/app/lib/global/demoAccounts";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";
import { demoEnabled } from "@/app/lib/global/serverEnv";

export async function generateMetadata({ params }: PageProps<"/[locale]/login">): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "auth").login;
  const description = demoEnabled() ? t.metaDescription : t.metaDescriptionNoDemo;
  return { title: t.metaTitle, description };
}

// Login (PRD §6.1, §6.13, §5.5). The form posts to /bff/auth/login. The ?next=
// return path is read on submit.
// The store wall and the form panel share one client form state; only the
// six store fields the wall draws are sent to the browser.
export default async function LoginPage({ params }: PageProps<"/[locale]/login">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  // Without the list the wall stands empty: signing in doesn't need it.
  const listed = (await getStores())?.data ?? [];
  const stores = listed.slice(0, 6).map(({ slug, name, theme, hero_image, logo, category }) => ({
    slug,
    name,
    theme,
    hero_image,
    logo,
    category,
  }));

  return (
    <main id="main" className="flex-1 py-8 lg:py-12">
      <div className="site-wrap">
        <LoginPanel stores={stores} demoAccounts={demoEnabled() ? demoAccounts : null} />
      </div>
    </main>
  );
}
