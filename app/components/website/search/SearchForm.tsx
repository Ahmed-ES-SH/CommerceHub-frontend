"use client";

import Form from "next/form";
import { useState } from "react";
import PillButton from "@/app/components/global/PillButton";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/website/routes";

/*
  The refine field: the awning's white search shell (DESIGN.md, Inputs), the
  one thing that floats. A GET form to this page, so `?q=` stays the source
  of truth: each search is a shareable URL and Back returns to the last one.
*/
export default function SearchForm({ query }: { query: string }) {
  const locale = useLocale();
  const t = useTranslation("search");
  const [value, setValue] = useState(query);
  const [shown, setShown] = useState(query);

  // Back, Forward or a chip changed the URL: show its search in the field.
  if (shown !== query) {
    setShown(query);
    setValue(query);
  }

  return (
    <Form
      action={routes.search(locale)}
      scroll={false}
      role="search"
      autoComplete="off"
      className="flex items-center gap-1.5 rounded-full bg-canvas-white py-[5px] ps-[18px] pe-[5px] text-night-ink shadow-awning-lift focus-within:shadow-search-focus max-sm:flex-wrap max-sm:rounded-[22px] max-sm:p-1.5"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5 flex-none fill-none stroke-dusk-ink max-sm:ms-2.5"
        strokeWidth={2.2}
        strokeLinecap="round"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <label htmlFor="search-q" className="sr-only">
        {t.searchLabel}
      </label>
      <input
        id="search-q"
        name="q"
        type="search"
        dir="auto"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={t.placeholder}
        className="h-11 min-w-0 flex-1 border-0 bg-transparent px-1.5 text-[1.05rem] outline-0 placeholder:text-dusk-ink focus-visible:outline-0"
      />
      <PillButton type="submit" variant="accent" className="focus-visible:outline-awning-cobalt! max-sm:w-full">
        {t.submit}
      </PillButton>
    </Form>
  );
}
