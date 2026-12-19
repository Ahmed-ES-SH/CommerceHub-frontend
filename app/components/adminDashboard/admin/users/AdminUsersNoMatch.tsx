import PillLink from "@/app/components/global/PillLink";
import { usersHref, type UserRole, type UserSort } from "@/app/helpers/dashboard/adminUsersView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";

export default function AdminUsersNoMatch({
  locale,
  q,
  role,
  sort,
  scenario,
}: {
  locale: Locale;
  q: string;
  role: UserRole | null;
  sort: UserSort | null;
  scenario: string;
}) {
  const t = getTranslations(locale, "users");
  const searching = q !== "";
  const copy = searching ? t.noResults : t.noRole;
  const href = searching
    ? usersHref(locale, { role, q: "", sort }, scenario)
    : usersHref(locale, { q, sort }, scenario);
  const action = searching ? t.noResults.clear : t.noRole.showAll;

  return (
    <div className="flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
      <div className="flex flex-col gap-1.5">
        <p className="text-[1.25rem] font-bold text-night-ink">
          {searching ? richMessage(copy.title, { term: <bdi>{q}</bdi> }) : copy.title}
        </p>
        <p className="text-[0.95rem] text-dusk-ink">{copy.text}</p>
      </div>
      <PillLink href={href} variant="line" className="min-h-11">
        {action}
      </PillLink>
    </div>
  );
}
