import Link from "next/link";
import AccountMenu from "@/app/components/global/AccountMenu";
import LanguageSwitcher from "@/app/components/global/LanguageSwitcher";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export default function AdminTopBarActions({ locale }: { locale: Locale }) {
  const labels = getTranslations(locale, "adminFrame");

  return (
    <>
      <div className="hidden items-center gap-6 lg:flex">
        <Link
          href={routes.home(locale)}
          className="min-h-11 content-center text-canvas-white underline-offset-4 hover:underline"
        >
          {labels.viewSite}
        </Link>
        <LanguageSwitcher />
      </div>
      <AccountMenu />
    </>
  );
}
