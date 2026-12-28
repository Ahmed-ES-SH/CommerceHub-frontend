"use client";

import Form from "next/form";
import type { SubmitEvent } from "react";
import type { ListSearchFieldProps } from "@/app/components/global/ListSearchField";
import SearchInput from "@/app/components/global/SearchInput";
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
  placeholder,
  className,
  query,
}: ListSearchFieldProps & {
  /** The address's query, without its "?". */
  query: string;
}) {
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
      className={cn("w-full", className)}
    >
      {search.keptParams.map(([name, value], index) => (
        <input key={`${name}-${index}`} type="hidden" name={name} value={value} />
      ))}
      <SearchInput
        label={label}
        placeholder={placeholder}
        name="q"
        maxLength={200}
        value={search.text}
        onChange={(event) => search.type(event.target.value)}
      />
    </Form>
  );
}
