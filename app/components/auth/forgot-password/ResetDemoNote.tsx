import Link from "next/link";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

// The dashed note under the steps. Its sentence links to the sign-in page,
// where a fresh demo shopper or vendor login can be used.
export default function ResetDemoNote({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "auth").forgotPassword;

  return (
    <div className="rounded-xl border-2 border-dashed border-kerb-line p-6">
      <h3 className="m-0 text-[1.05rem] leading-[1.3] font-semibold">{t.demoTitle}</h3>
      <p className="m-0 mt-2 text-[0.95rem] text-dusk-ink">
        {t.demoBefore}{" "}
        <Link
          href={`/${locale}/login`}
          className="font-semibold text-awning-cobalt underline underline-offset-2 hover:text-awning-cobalt-deep"
        >
          {t.demoLink}
        </Link>
        {t.demoAfter}
      </p>
    </div>
  );
}
