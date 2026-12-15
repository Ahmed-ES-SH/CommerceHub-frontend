"use client";

import { Search } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import DialogShell from "@/app/components/global/DialogShell";
import LandingPageProductOption from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageProductOption";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

const limit = storeSectionLimits.featured_products.product_ids;

/*
  "Choose products" (build notes 19): the store's active products as
  checkboxes, with a search. The products the section already has keep their
  order, and new ones go after them. A chosen product that shoppers can't see
  isn't offered but still takes a place, so the dialog says so.
*/
export default function LandingPageProductsDialog({
  open,
  products,
  currentIds,
  onClose,
  onUse,
}: {
  open: boolean;
  products: ProductCard[];
  /** The products the section has now, in the seller's order. */
  currentIds: string[];
  onClose: () => void;
  onUse: (productIds: string[]) => void;
}) {
  const t = useTranslation("landingPage.products");
  const items = useTranslation("landingPage.items");
  const problems = useTranslation("landingPage.problems");
  const locale = useLocale();
  const searchId = useId();
  const [pickedIds, setPickedIds] = useState<string[] | null>(null);
  const [term, setTerm] = useState("");
  const [nothingChosen, setNothingChosen] = useState(false);

  const chosenIds = pickedIds ?? currentIds;
  const full = chosenIds.length >= limit;
  const hiddenCount = chosenIds.filter((id) => !products.some((product) => product.id === id)).length;
  const needle = term.trim().toLocaleLowerCase();
  const found = products.filter((product) => product.name.toLocaleLowerCase().includes(needle));

  // The dialog stays mounted, so each visit starts again from the section's products.
  function close() {
    setPickedIds(null);
    setTerm("");
    setNothingChosen(false);
    onClose();
  }

  function toggle(id: string) {
    setPickedIds(
      chosenIds.includes(id) ? chosenIds.filter((chosen) => chosen !== id) : [...chosenIds, id],
    );
    setNothingChosen(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (chosenIds.length === 0) {
      setNothingChosen(true);
      return;
    }
    // A product that was cleared and ticked again keeps its old place.
    const kept = currentIds.filter((id) => chosenIds.includes(id));
    const added = chosenIds.filter((id) => !currentIds.includes(id));
    onUse([...kept, ...added]);
    close();
  }

  const shell = {
    open,
    onOpenChange: (next: boolean) => {
      if (!next) close();
    },
    title: formatMessage(t.title, { count: formatNumber(limit, locale) }),
    cancelLabel: t.cancel,
    closeLabel: t.close,
  };

  if (products.length === 0) {
    return (
      <DialogShell mode="choices" {...shell}>
        <p className="m-0 text-dusk-ink">{t.empty}</p>
      </DialogShell>
    );
  }

  return (
    <DialogShell
      mode="form"
      {...shell}
      primaryLabel={t.use}
      error={nothingChosen ? problems.products : null}
      onSubmit={submit}
    >
      <div className="relative">
        <Search
          className="pointer-events-none absolute start-3.5 top-1/2 size-5 -translate-y-1/2 text-dusk-ink"
          aria-hidden="true"
          focusable="false"
        />
        <label htmlFor={searchId} className="sr-only">
          {t.search}
        </label>
        <input
          id={searchId}
          type="search"
          dir="auto"
          autoComplete="off"
          value={term}
          placeholder={t.search}
          onChange={(event) => setTerm(event.target.value)}
          onKeyDown={(event) => {
            // The list follows the typing, so Enter must not send the dialog's form.
            if (event.key === "Enter") event.preventDefault();
          }}
          className="h-11 w-full rounded-full border-[1.5px] border-dusk-ink bg-canvas-white ps-11 pe-4 text-base text-night-ink placeholder:text-dusk-ink"
        />
      </div>

      {found.length > 0 && (
        <ul className="m-0 flex max-h-[45dvh] list-none flex-col gap-2 overflow-y-auto p-1">
          {found.map((product) => {
            const checked = chosenIds.includes(product.id);
            return (
              <LandingPageProductOption
                key={product.id}
                product={product}
                checked={checked}
                disabled={full && !checked}
                onToggle={() => toggle(product.id)}
              />
            );
          })}
        </ul>
      )}

      <div role="status" className="flex flex-col gap-1 text-[0.9rem] text-dusk-ink">
        {found.length === 0 && (
          <p className="m-0 wrap-anywhere text-night-ink">
            {formatMessage(t.noMatch, { term: isolate(term.trim()) })}
          </p>
        )}
        <p className="tnum m-0">
          {formatMessage(items.chosen, {
            count: formatNumber(chosenIds.length, locale),
            total: formatNumber(limit, locale),
          })}
        </p>
        {full && (
          <p className="m-0 font-semibold text-night-ink">
            {formatMessage(t.full, { count: formatNumber(chosenIds.length, locale) })}
          </p>
        )}
        {hiddenCount > 0 && <p className="m-0">{formatPlural(t.hiddenChosen, hiddenCount, locale)}</p>}
      </div>
    </DialogShell>
  );
}
