"use client";

import { Suspense } from "react";
import ListSearchForm from "@/app/components/global/ListSearchForm";
import SearchParamsReader from "@/app/components/global/SearchParamsReader";

export type ListSearchFieldProps = {
  /** The list's own address, without a query: routes.admin.users(locale). */
  action: string;
  /** The field's name, for screen readers: "Search users". */
  label: string;
  /** What to type, shown in the empty field; the label by default. */
  placeholder?: string;
  /** The field's width in its toolbar, such as "md:max-w-80". */
  className?: string;
};

/*
  The search of every dashboard list. It keeps ?q= in step with what is typed
  and leaves the other parts of the address as they are.

  Put it outside anything keyed by the address (a panel or a <Suspense> with
  key={q}): a new key mounts a new field, which loses the focus and the word.
*/
export default function ListSearchField(props: ListSearchFieldProps) {
  return (
    <Suspense fallback={<ListSearchForm {...props} query="" />}>
      <SearchParamsReader>{(query) => <ListSearchForm {...props} query={query} />}</SearchParamsReader>
    </Suspense>
  );
}
