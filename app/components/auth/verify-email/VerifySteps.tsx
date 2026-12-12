import VerifyInboxNote from "@/app/components/auth/verify-email/VerifyInboxNote";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const STEP_KEYS = ["open", "confirm", "start"] as const;

// The side column: what happens to the code, in three numbered steps, then
// the inbox note. Step numbers use Latin digits in both languages.
export default function VerifySteps({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "auth").verifyEmail;
  const number = new Intl.NumberFormat(locale, { numberingSystem: "latn" });

  return (
    <aside className="flex flex-col gap-10 lg:pt-2" aria-labelledby="verify-steps-title">
      <div className="flex flex-col gap-6">
        <h2 id="verify-steps-title" className="m-0 text-headline">
          {t.stepsTitle}
        </h2>
        <ol className="m-0 flex list-none flex-col gap-6 p-0">
          {STEP_KEYS.map((key, index) => (
            <li key={key} className="flex items-start gap-4">
              <span className="tnum inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-2 border-night-ink font-heading text-[1.3rem] font-extrabold [font-stretch:130%]">
                {number.format(index + 1)}
              </span>
              <div className="grid gap-1 pt-0.5">
                <h3 className="m-0 text-[1.05rem] leading-[1.3] font-semibold">{t.steps[key].title}</h3>
                <p className="m-0 max-w-[42ch] text-dusk-ink">{t.steps[key].body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <VerifyInboxNote locale={locale} />
    </aside>
  );
}
