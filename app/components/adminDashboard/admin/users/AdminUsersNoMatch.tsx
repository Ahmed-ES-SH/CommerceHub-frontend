import PillLink from "@/app/components/global/PillLink";
import { usersHref, type UserRole, type UserSort } from "@/app/helpers/dashboard/adminUsersView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";

type AdminUsersNoMatchProps = {
  locale: Locale;
  q: string;
  role: UserRole | null;
  sort: UserSort | null;
  /** The users that match the search, whatever their role. */
  matchCount: number;
};

/* The words and the way out, for the one reason the list is empty. */
function emptyListCopy({ locale, q, role, sort, matchCount }: AdminUsersNoMatchProps) {
  const t = getTranslations(locale, "users");

  if (q && role && matchCount > 0) {
    const { title, text, searchAll } = t.noResultsInRole;
    return { title, text, action: searchAll, href: usersHref(locale, { q, sort }) };
  }
  if (q) {
    const { title, text, clear } = t.noResults;
    return { title, text, action: clear, href: usersHref(locale, { role, sort }) };
  }
  const { title, text, showAll } = t.noRole;
  return { title, text, action: showAll, href: usersHref(locale, { sort }) };
}

export default function AdminUsersNoMatch(props: AdminUsersNoMatchProps) {
  const { title, text, action, href } = emptyListCopy(props);

  return (
    <div className="flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
      <div className="flex flex-col gap-1.5">
        <p className="text-[1.25rem] font-bold text-night-ink wrap-anywhere">
          {richMessage(title, { term: <bdi>{props.q}</bdi> })}
        </p>
        <p className="text-[0.95rem] text-dusk-ink">{text}</p>
      </div>
      <PillLink href={href} variant="line" className="min-h-11">
        {action}
      </PillLink>
    </div>
  );
}
