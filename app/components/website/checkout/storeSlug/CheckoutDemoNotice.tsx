import { Info } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/** The demo strip: no real money moves on this site, and the demo store keeps no orders. */
export default function CheckoutDemoNotice({
  demoStore,
  className,
}: {
  demoStore: boolean;
  className?: string;
}) {
  const t = useTranslation("checkout");
  return (
    <p
      className={cn(
        "flex items-start gap-3 rounded-xl bg-awning-mist p-3.5 text-sm text-night-ink",
        className,
      )}
    >
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>
        {t.demoNotice} {demoStore && t.demoStoreNotice}
      </span>
    </p>
  );
}
