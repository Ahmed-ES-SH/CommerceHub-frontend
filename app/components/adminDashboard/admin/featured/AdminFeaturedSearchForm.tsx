import { Search } from "lucide-react";
import Form from "next/form";
import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* A GET form to this page, so the word is part of the address. The development state switch rides along. */
export default function AdminFeaturedSearchForm({
  locale,
  q,
  scenario,
  mainAction,
}: {
  locale: Locale;
  q: string;
  scenario: string;
  mainAction: boolean;
}) {
  const t = useTranslation("featured.search");

  return (
    <Form
      action={routes.admin.featured(locale)}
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
        <label htmlFor="admin-featured-q" className="sr-only">
          {t.label}
        </label>
        {/* Keyed on q so Back and Forward keep the field aligned with the address. */}
        <input
          key={q}
          id="admin-featured-q"
          name="q"
          type="search"
          dir="auto"
          enterKeyHint="search"
          defaultValue={q}
          placeholder={t.label}
          className="h-[46px] w-full rounded-full border-[1.5px] border-dusk-ink bg-canvas-white ps-11 pe-4 text-[0.95rem] text-night-ink placeholder:text-dusk-ink"
        />
      </div>
      <PillButton type="submit" variant={mainAction ? "accent" : "line"} className="h-[46px] px-5">
        {t.submit}
      </PillButton>
    </Form>
  );
}
