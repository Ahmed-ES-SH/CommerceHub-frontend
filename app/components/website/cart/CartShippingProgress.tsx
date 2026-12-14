import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ResolvedCartStore } from "@/app/helpers/website/resolveCart";

export default function CartShippingProgress({ group }: { group: ResolvedCartStore }) {
  const t = useTranslation("cart");
  return (
    <div className="flex flex-col gap-2">
      <div
        className="h-2.5 overflow-hidden rounded-full bg-pavement"
        role="progressbar"
        aria-label={t.freeShippingProgress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(group.freeShippingProgress)}
      >
        <div
          className="h-full rounded-full bg-store"
          style={{ width: `${group.freeShippingProgress}%` }}
        />
      </div>
      {group.freeShippingProgress < 100 && (
        <p className="text-sm text-dusk-ink">
          {richMessage(t.freeShippingRemaining, {
            amount: <bdi dir="ltr">{group.remainingForFreeShipping}</bdi>,
          })}
        </p>
      )}
    </div>
  );
}
