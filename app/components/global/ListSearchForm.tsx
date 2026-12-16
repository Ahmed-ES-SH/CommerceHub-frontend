"use client";

import { Search } from "lucide-react";
import Form from "next/form";
import { useId, type SubmitEvent } from "react";
import type { ListSearchFieldProps } from "@/app/components/global/ListSearchField";
import { useListSearch } from "@/app/hooks/dashboard/useListSearch";
import { cn } from "@/app/lib/global/utils";

/*
  The form of ListSearchField. Before the page runs it is a plain GET form:
  the rest of the address rides along as hidden fields, and the page number
  doesn't, so a new search starts at page 1.
*/
export default function ListSearchForm({
  action,
  label,
  placeholder = label,
  className,
  query,
}: ListSearchFieldProps & {
  /** The address's query, without its "?". */
  query: string;
}) {
  const inputId = useId();
  const search = useListSearch(action, query);

  function submitNow(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    // From the field and not from the state, which misses what was typed
    // before the page ran.
    search.submit(String(new FormData(event.currentTarget).get("q") ?? ""));
  }

  return (
    <Form
      action={action}
      role="search"
      autoComplete="off"
      onSubmit={submitNow}
      className={cn("relative w-full", className)}
    >
      {search.keptParams.map(([name, value], index) => (
        <input key={`${name}-${index}`} type="hidden" name={name} value={value} />
      ))}
      <Search
        className="pointer-events-none absolute start-3.5 top-1/2 size-5 -translate-y-1/2 text-dusk-ink"
        aria-hidden="true"
        focusable="false"
      />
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      {/*
        The same padding at both ends: dir="auto" turns the field's own start
        with what is typed, and the icon stays at the page's start.
      */}
      <input
        id={inputId}
        name="q"
        type="search"
        dir="auto"
        enterKeyHint="search"
        maxLength={200}
        value={search.text}
        onChange={(event) => search.type(event.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-full border-[1.5px] border-dusk-ink bg-canvas-white px-11 text-[0.95rem] text-night-ink placeholder:text-dusk-ink"
      />
    </Form>
  );
}
