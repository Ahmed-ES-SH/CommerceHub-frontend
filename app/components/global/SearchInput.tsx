"use client";

import { Search } from "lucide-react";
import { useId, type ComponentProps } from "react";

type SearchInputProps = Omit<ComponentProps<"input">, "id" | "type" | "className"> & {
  /** The field's name, for screen readers: "Search users". */
  label: string;
};

/*
  The look of a dashboard's search field: the icon, a name for screen readers
  and the pill. Its user owns the word and says what happens with it.
*/
export default function SearchInput({ label, placeholder = label, ...field }: SearchInputProps) {
  const inputId = useId();

  return (
    <div className="relative w-full">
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
        {...field}
        id={inputId}
        type="search"
        dir="auto"
        enterKeyHint="search"
        placeholder={placeholder}
        className="h-11 w-full rounded-full border-[1.5px] border-dusk-ink bg-canvas-white px-11 text-[0.95rem] text-night-ink placeholder:text-dusk-ink"
      />
    </div>
  );
}
