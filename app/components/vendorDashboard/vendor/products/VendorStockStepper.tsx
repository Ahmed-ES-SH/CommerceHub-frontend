"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/** Six digits are far more than a shelf holds, and keep the box from overflowing. */
const TYPED = { signed: /^[+-]?\d{1,6}$/, unsigned: /^\d{1,6}$/ };

/*
  A number with a button on each side (build notes 5: "How many?"). It can
  also be typed in. `signed` lets it go below zero for a product with
  options, where each row changes by its own amount. What is typed stays in
  the box while it is half written ("-"), and the number follows it.
*/
export default function VendorStockStepper({
  id,
  value,
  onChange,
  signed,
  disabled,
  invalid,
  label,
  describedBy,
}: {
  id: string;
  value: number;
  onChange: (value: number) => void;
  signed: boolean;
  disabled: boolean;
  invalid: boolean;
  label: string;
  describedBy?: string;
}) {
  const t = useTranslation("vendorProducts.adjust");
  // null: the box shows the number itself. A string: what the seller is typing.
  const [draft, setDraft] = useState<string | null>(null);
  const floor = signed ? Number.NEGATIVE_INFINITY : 0;
  const shown = value > 0 && signed ? `+${value}` : String(value);

  function step(by: number) {
    setDraft(null);
    onChange(Math.max(floor, value + by));
  }

  function type(text: string) {
    const pattern = signed ? TYPED.signed : TYPED.unsigned;
    if (text !== "" && text !== "-" && text !== "+" && !pattern.test(text)) return;
    setDraft(text);
    onChange(pattern.test(text) ? Number(text) : 0);
  }

  const button =
    "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-night-ink transition-colors duration-150 hover:bg-pavement disabled:pointer-events-none disabled:opacity-50";

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex h-12 w-full items-center justify-between gap-1 rounded-full border-2 bg-canvas-white px-1",
        invalid ? "border-error-brick" : "border-night-ink",
        "focus-within:ring-2 focus-within:ring-awning-cobalt",
      )}
    >
      <button type="button" className={button} disabled={disabled} onClick={() => step(-1)} aria-label={t.decrease}>
        <Minus className="size-5" aria-hidden="true" focusable="false" />
      </button>
      <input
        id={id}
        type="text"
        inputMode={signed ? "text" : "numeric"}
        dir="ltr"
        autoComplete="off"
        aria-label={label}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        value={draft ?? shown}
        onChange={(event) => type(event.target.value)}
        onBlur={() => setDraft(null)}
        onFocus={(event) => event.target.select()}
        className="tnum min-w-0 flex-1 bg-transparent text-center font-heading text-[1.4rem] font-extrabold text-night-ink outline-none"
      />
      <button type="button" className={button} disabled={disabled} onClick={() => step(1)} aria-label={t.increase}>
        <Plus className="size-5" aria-hidden="true" focusable="false" />
      </button>
    </div>
  );
}
