import { CircleAlert, CircleCheck } from "lucide-react";
import type { RefObject } from "react";
import type { CancelNotice } from "@/app/hooks/dashboard/useCancelMyOrder";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

type Props = { notice: CancelNotice; storeName: string; noticeRef: RefObject<HTMLDivElement | null> };

/*
  The answer to a cancel dialog, at the top of "Where your order is". The
  dialog's opener can be gone by now, so the page moves focus here.
*/
export default function OrderNotice({ notice, storeName, noticeRef }: Props) {
  const t = useTranslation("myOrders.details");
  const success = notice.kind === "success";
  const Icon = success ? CircleCheck : CircleAlert;

  return (
    <div
      ref={noticeRef}
      tabIndex={-1}
      role={success ? "status" : "alert"}
      className={cn(
        "mb-6 flex items-start gap-3 rounded-xl border-2 bg-canvas-white p-4 font-semibold text-night-ink",
        "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-night-ink",
        success ? "border-night-ink" : "border-error-brick",
      )}
    >
      <Icon
        aria-hidden="true"
        focusable="false"
        className={cn("mt-0.5 size-5 shrink-0", success ? "text-night-ink" : "text-error-brick")}
      />
      <span>{richMessage(t.dialog[notice.text], { store: <bdi>{storeName}</bdi> })}</span>
    </div>
  );
}
