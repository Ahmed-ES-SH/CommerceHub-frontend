import Link from "next/link";
import LanguageSwitcher from "@/app/components/global/LanguageSwitcher";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export default function AdminPanelActions({ locale }: { locale: Locale }) {
  const labels = getTranslations(locale, "adminFrame");

  return (
    <div className="flex flex-col items-start gap-4 border-t border-canvas-white/15 pt-4 text-canvas-white">
      <Link href={routes.home(locale)} className="min-h-11 content-center underline-offset-4 hover:underline">
        {labels.viewSite}
      </Link>
      <LanguageSwitcher />
    </div>
  );
}
