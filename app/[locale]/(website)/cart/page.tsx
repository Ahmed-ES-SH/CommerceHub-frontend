import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CartPage from "@/app/components/website/cart/CartPage";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

export async function generateMetadata({ params }: PageProps<"/[locale]/cart">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "cart");
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function CartRoute({
  params,
}: PageProps<"/[locale]/cart">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return (
    <TranslationsProvider messages={pickMessages(locale, ["cart"])}>
      <CartPage locale={locale} />
    </TranslationsProvider>
  );
}
