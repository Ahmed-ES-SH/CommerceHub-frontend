"use client";

import Money from "@/app/components/global/Money";
import VendorProductThumb from "@/app/components/vendorDashboard/shared/VendorProductThumb";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

/* One product of the "Choose products" dialog: the whole row ticks its box. */
export default function LandingPageProductOption({
  product,
  checked,
  disabled,
  onToggle,
}: {
  product: ProductCard;
  checked: boolean;
  /** The section is full, so only a chosen product can change. */
  disabled: boolean;
  onToggle: () => void;
}) {
  const locale = useLocale();

  return (
    <li>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-kerb-line p-2 has-[:checked]:border-awning-cobalt has-[:checked]:bg-awning-mist has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={onToggle}
          className="ms-1 size-[18px] shrink-0 cursor-pointer accent-awning-cobalt disabled:cursor-not-allowed"
        />
        <VendorProductThumb product={product} size="table" />
        <span className="flex min-w-0 flex-col gap-0.5">
          <bdi className="text-[0.95rem] leading-tight font-bold wrap-anywhere">{product.name}</bdi>
          <Money
            cents={product.price_from_cents}
            locale={locale}
            className="tnum self-start text-[0.85rem] text-dusk-ink"
          />
        </span>
      </label>
    </li>
  );
}
