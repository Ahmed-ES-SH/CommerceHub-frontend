import PillLink from "@/app/components/global/PillLink";
import { usersHref } from "@/app/helpers/dashboard/adminUsersView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";

export default function AdminUsersNoMatch({
  locale,
  q,
  scenario,
}: {
  locale: Locale;
  q: string;
  scenario: string;
}) {
  const t = getTranslations(locale, "users").noResults;

  return (
    <div className="flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
      <div className="flex flex-col gap-1.5">
        <p className="text-[1.25rem] font-bold text-night-ink">
          {richMessage(t.title, { term: <bdi>{q}</bdi> })}
        </p>
        <p className="text-[0.95rem] text-dusk-ink">{t.text}</p>
      </div>
      <PillLink href={usersHref(locale, {}, scenario)} variant="line" className="min-h-11">
        {t.clear}
      </PillLink>
    </div>
  );
}
