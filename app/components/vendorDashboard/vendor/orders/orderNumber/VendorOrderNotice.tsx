import type { RefObject } from "react";
import OutcomeNotice from "@/app/components/global/OutcomeNotice";
import type { VendorOrderNotice as Notice } from "@/app/helpers/dashboard/changeVendorOrder";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* How a change to the order ended, above the delivery panel. */
export default function VendorOrderNotice({
  notice,
  noticeRef,
}: {
  notice: Notice;
  noticeRef: RefObject<HTMLDivElement | null>;
}) {
  const t = useTranslation("vendorOrders.details.dialog");
  const done = notice.kind === "done";

  return (
    <OutcomeNotice tone={done ? "success" : "refusal"} noticeRef={noticeRef} className="print:hidden">
      {done ? t.done[notice.text] : t[notice.text]}
    </OutcomeNotice>
  );
}
