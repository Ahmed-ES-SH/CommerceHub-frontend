import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

// The dashed note under the steps: where else to look before a fresh code.
export default function VerifyInboxNote({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "auth").verifyEmail;

  return (
    <div className="rounded-xl border-2 border-dashed border-kerb-line p-6">
      <h3 className="m-0 text-[1.05rem] leading-[1.3] font-semibold">{t.inboxTitle}</h3>
      <p className="m-0 mt-2 text-[0.95rem] text-dusk-ink">{t.inboxBody}</p>
    </div>
  );
}
