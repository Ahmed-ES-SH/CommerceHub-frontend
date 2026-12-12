import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LoginPanel from "@/app/components/auth/login/LoginPanel";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

export async function generateMetadata({ params }: PageProps<"/[locale]/login">): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "auth").login;
  return { title: t.metaTitle, description: t.metaDescription };
}

// Login (PRD §6.1, §6.13, §5.5). Sign-in is mocked until the BFF lands; see
// app/helpers/global/mockSignIn.ts. The ?next= return path is read on submit.
// The street image panel and the form panel share one client form state.
export default async function LoginPage({ params }: PageProps<"/[locale]/login">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <main id="main" className="flex-1 py-8 lg:py-12">
      <div className="site-wrap">
        <LoginPanel />
      </div>
    </main>
  );
}
