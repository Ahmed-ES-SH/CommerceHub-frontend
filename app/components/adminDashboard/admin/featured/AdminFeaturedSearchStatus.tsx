import PillButton from "@/app/components/global/PillButton";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminFeaturedSearch } from "@/app/hooks/dashboard/useAdminFeaturedSearch";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  What the search says: the last decision, then how many match. It says nothing
  while a word is searched, and offers to try again after a search that failed.
*/
export default function AdminFeaturedSearchStatus({
  locale,
  search,
  done,
  onRetry,
}: {
  locale: Locale;
  search: AdminFeaturedSearch;
  done: string | null;
  onRetry: () => void;
}) {
  const t = useTranslation("featured.search");
  const failure = useTranslation("featured.failed");

  function outcome() {
    if (search.status === "tooShort") return t.tooShort;
    if (search.status === "failed") return t.failed;
    if (search.status !== "found" || !search.found) return "";
    const { total } = search.found.meta;
    if (total === 0) return richMessage(t.none, { term: <bdi>{search.word}</bdi> });
    return formatPlural(t.matches, total, locale);
  }

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        className="tnum flex flex-col gap-0.5 text-[0.95rem] font-semibold wrap-anywhere"
      >
        {done && <p>{done}</p>}
        <p>{outcome()}</p>
      </div>
      {search.status === "failed" && (
        <PillButton variant="line" onClick={onRetry} className="min-h-11 self-start">
          {failure.tryAgain}
        </PillButton>
      )}
    </>
  );
}
