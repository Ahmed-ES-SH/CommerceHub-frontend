import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LoginPanel from "@/app/components/auth/login/LoginPanel";
import { getStores } from "@/app/helpers/website/getStores";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

export async function generateMetadata({ params }: PageProps<"/[locale]/login">): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "auth").login;
  return { title: t.metaTitle, description: t.metaDescription };
}

// Login (PRD §6.1, §6.13, §5.5). Sign-in is mocked until the BFF lands; see
// app/helpers/global/mockSignIn.ts. The ?next= return path is read on submit.
// The store wall and the form panel share one client form state; only the
// six store fields the wall draws are sent to the browser.
export default async function LoginPage({ params }: PageProps<"/[locale]/login">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const { data } = await getStores();
  const stores = data.slice(0, 6).map(({ slug, name, theme, hero_image, logo, category }) => ({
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
        <LoginPanel stores={stores} />
      </div>
    </main>
  );
}
