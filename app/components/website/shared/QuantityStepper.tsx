"use client";

import { Minus, Plus } from "lucide-react";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  value: number;
  limit: number;
  locale: Locale;
  decreaseLabel: string;
  increaseLabel: string;
  disabled?: boolean;
  onChange: (quantity: number) => void;
};

export default function QuantityStepper({
  value,
  limit,
  locale,
  decreaseLabel,
  increaseLabel,
  disabled = false,
  onChange,
}: Props) {
  return (
    <div className="inline-flex h-12 items-center rounded-full border-2 border-night-ink bg-canvas-white px-1">
      <button
        type="button"
        aria-label={decreaseLabel}
        disabled={disabled || value <= 1}
        onClick={() => onChange(value - 1)}
        className="grid size-11 place-items-center rounded-full hover:bg-pavement disabled:opacity-50"
      >
        <Minus size={18} aria-hidden="true" />
      </button>
      <output className="w-9 text-center tnum" aria-live="polite">
        {formatNumber(value, locale)}
      </output>
      <button
        type="button"
        aria-label={increaseLabel}
        disabled={disabled || value >= limit}
        onClick={() => onChange(value + 1)}
        className="grid size-11 place-items-center rounded-full hover:bg-pavement disabled:opacity-50"
      >
        <Plus size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
