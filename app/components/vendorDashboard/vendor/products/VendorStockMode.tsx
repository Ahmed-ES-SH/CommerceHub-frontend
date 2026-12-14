"use client";

import { useId, useRef, type KeyboardEvent } from "react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { StockMode } from "@/app/lib/dashboard/stockAdjustSchema";
import { cn } from "@/app/lib/global/utils";

const MODES: StockMode[] = ["add", "remove"];

/*
  "What changed?": add stock or remove stock (build notes 5). Two radios in
  a group: the arrow keys move between them, as they do in a native group,
  and only the chosen one is in the tab order.
*/
export default function VendorStockMode({
  value,
  onChange,
  disabled,
}: {
  value: StockMode;
  onChange: (mode: StockMode) => void;
  disabled: boolean;
}) {
  const t = useTranslation("vendorProducts.adjust");
  const labelId = useId();
  const buttons = useRef<Record<StockMode, HTMLButtonElement | null>>({ add: null, remove: null });

  function move(event: KeyboardEvent) {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    const next: StockMode = value === "add" ? "remove" : "add";
    onChange(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className="flex flex-col gap-2">
      <span id={labelId} className="text-[0.95rem] font-bold text-night-ink">
        {t.modeLabel}
      </span>
      <div role="radiogroup" aria-labelledby={labelId} className="grid grid-cols-2 gap-3">
        {MODES.map((mode) => (
          <button
            key={mode}
            ref={(node) => {
              buttons.current[mode] = node;
            }}
            type="button"
            role="radio"
            aria-checked={value === mode}
            tabIndex={value === mode ? 0 : -1}
            disabled={disabled}
            onClick={() => onChange(mode)}
            onKeyDown={move}
            className={cn(
              "h-11 cursor-pointer rounded-full border-2 border-night-ink text-[0.95rem] font-bold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50",
              value === mode ? "bg-night-ink text-canvas-white" : "text-night-ink hover:bg-pavement",
            )}
          >
            {t[mode]}
          </button>
        ))}
      </div>
    </div>
  );
}
