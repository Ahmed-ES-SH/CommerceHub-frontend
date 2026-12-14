"use client";

import { useId } from "react";
import { Search } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";

type ErrorPageSearchProps = {
  /** Where the form goes: the search results page. */
  action: string;
  /** The screen reader's word for the field. */
  label: string;
  placeholder: string;
  submit: string;
};

/*
  The search field in the awning (DESIGN.md, Inputs): a white pill shell
  with a marigold button. It is a plain GET form, so it works without
  JavaScript and sends the shopper's words to the search page.
*/
export default function ErrorPageSearch({ action, label, placeholder, submit }: ErrorPageSearchProps) {
  const id = useId();

  return (
    <form
      role="search"
      action={action}
      method="get"
      className="flex w-full items-center gap-1.5 rounded-full bg-canvas-white py-[5px] ps-[18px] pe-[5px] text-night-ink shadow-awning-lift focus-within:shadow-search-focus max-sm:flex-wrap max-sm:rounded-[22px] max-sm:p-1.5"
    >
      <Search aria-hidden="true" className="size-5 flex-none text-dusk-ink max-sm:ms-2.5" />
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name="q"
        type="search"
        placeholder={placeholder}
        className="h-11 min-w-0 flex-1 border-0 bg-transparent px-1.5 text-[1.05rem] outline-0 placeholder:text-dusk-ink focus-visible:outline-0"
      />
      <PillButton type="submit" variant="accent" className="focus-visible:outline-awning-cobalt! max-sm:w-full">
        {submit}
      </PillButton>
    </form>
  );
}
