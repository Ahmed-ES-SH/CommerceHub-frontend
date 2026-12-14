import { Search } from "lucide-react";
import Form from "next/form";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { pillButton } from "@/app/lib/global/pillButton";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  GET form targeting this page so the search term lives in the URL (?q=)
  and a new search starts on page 1 while keeping ?mock=.
*/
export default function AdminUsersSearch({
  locale,
  q,
  scenario,
}: {
  locale: Locale;
  q: string;
  scenario: string;
}) {
  const t = getTranslations(locale, "users").search;

  return (
    <Form
      action={routes.admin.users(locale)}
      scroll={false}
      role="search"
      autoComplete="off"
      className="flex w-full min-w-0 items-center gap-2.5 md:max-w-xl"
    >
      {scenario !== "normal" && <input type="hidden" name="mock" value={scenario} />}
      <div className="relative min-w-0 flex-1">
        <Search
          className="pointer-events-none absolute start-3.5 top-1/2 size-5 -translate-y-1/2 text-dusk-ink"
          aria-hidden="true"
          focusable="false"
        />
        <label htmlFor="admin-users-q" className="sr-only">
          {t.label}
        </label>
        {/* Keyed on q so Back and Forward keep the input aligned with the URL. */}
        <input
          key={q}
          id="admin-users-q"
          name="q"
          type="search"
          dir="auto"
          enterKeyHint="search"
          defaultValue={q}
          placeholder={t.label}
          className="h-11 w-full rounded-full border-[1.5px] border-dusk-ink bg-canvas-white ps-11 pe-4 text-[0.95rem] text-night-ink placeholder:text-dusk-ink"
        />
      </div>
      <button type="submit" className={cn(pillButton({ variant: "line" }), "h-11 px-5")}>
        {t.submit}
      </button>
    </Form>
  );
}
