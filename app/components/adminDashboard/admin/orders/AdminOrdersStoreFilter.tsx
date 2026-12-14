"use client";

import { Check, ChevronDown } from "lucide-react";
import TextField from "@/app/components/global/form/TextField";
import { useAdminOrdersStoreFilter } from "@/app/hooks/dashboard/useAdminOrdersStoreFilter";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderStoreTile } from "@/app/lib/dashboard/adminTypes";
import { cn } from "@/app/lib/global/utils";

const FIELD_ID = "admin-orders-store";
const LIST_ID = `${FIELD_ID}-list`;
const popup =
  "absolute inset-x-0 top-full z-20 mt-1 rounded-[10px] border-2 border-night-ink bg-canvas-white shadow-awning-lift";

/*
  The Store filter: a list of stores that is searched by typing (build notes
  12), as an ARIA combobox. The focus stays in the field; the arrows move
  through the list, Enter chooses and Escape closes it.
*/
export default function AdminOrdersStoreFilter({
  stores,
  chosenSlug,
  onChoose,
}: {
  stores: Pick<AdminOrderStoreTile, "slug" | "name">[];
  chosenSlug: string | null;
  onChoose: (slug: string | null) => void;
}) {
  const t = useTranslation("adminOrders.filters");
  const { open, fieldText, matches, activeIndex, activeRef, choose, fieldEvents } = useAdminOrdersStoreFilter({
    choices: [{ slug: null, name: t.all }, ...stores],
    chosenSlug,
    onChoose,
  });
  const optionId = (index: number) => `${FIELD_ID}-${index}`;
  const listOpen = open && matches.length > 0;
  const nothingFound = open && matches.length === 0;

  return (
    <div className="relative">
      <TextField
        id={FIELD_ID}
        label={t.store}
        role="combobox"
        aria-expanded={listOpen}
        aria-controls={listOpen ? LIST_ID : undefined}
        aria-autocomplete="list"
        aria-activedescendant={listOpen && activeIndex >= 0 ? optionId(activeIndex) : undefined}
        autoComplete="off"
        spellCheck={false}
        dir="auto"
        value={fieldText}
        className="pe-10"
        {...fieldEvents}
      />
      <ChevronDown
        className="pointer-events-none absolute end-3 bottom-3.5 size-5 text-dusk-ink"
        aria-hidden="true"
        focusable="false"
      />
      {listOpen && (
        <ul id={LIST_ID} role="listbox" aria-label={t.store} className={cn(popup, "max-h-72 overflow-y-auto py-1")}>
          {matches.map((choice, index) => (
            <li
              key={choice.slug ?? "all"}
              id={optionId(index)}
              ref={index === activeIndex ? activeRef : undefined}
              role="option"
              aria-selected={choice.slug === chosenSlug}
              // Keeps the focus in the field, so the list is still open when the click lands.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(choice)}
              className={cn(
                "flex min-h-11 cursor-pointer items-center justify-between gap-2 px-3.5 py-2 hover:bg-pavement",
                index === activeIndex && "bg-pavement outline-2 -outline-offset-2 outline-awning-cobalt",
              )}
            >
              <bdi>{choice.name}</bdi>
              {choice.slug === chosenSlug && (
                <Check className="size-4 flex-none" aria-hidden="true" focusable="false" />
              )}
            </li>
          ))}
        </ul>
      )}
      <p role="status" className={nothingFound ? cn(popup, "px-3.5 py-3 text-dusk-ink") : "sr-only"}>
        {nothingFound && t.noStore}
      </p>
    </div>
  );
}
