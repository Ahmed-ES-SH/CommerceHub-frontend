import { DoorClosed, Hourglass, Lock, Truck } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const EFFECTS = [
  { key: "closes", icon: DoorClosed, className: "" },
  { key: "unpaid", icon: Hourglass, className: "" },
  { key: "paid", icon: Truck, className: "rtl:-scale-x-100" },
  { key: "readOnly", icon: Lock, className: "" },
] as const;

/* What a suspension does to shoppers, orders and the seller. */
export default function AdminStoreSuspendEffects() {
  const t = useTranslation("adminStores.details.dialogs.suspend");

  return (
    <ul className="flex flex-col gap-3 text-[0.95rem]">
      {EFFECTS.map(({ key, icon: Icon, className }) => (
        <li key={key} className="flex items-start gap-3">
          <Icon className={`mt-0.5 size-5 flex-none ${className}`} aria-hidden="true" focusable="false" />
          <span>{t[key]}</span>
        </li>
      ))}
    </ul>
  );
}
