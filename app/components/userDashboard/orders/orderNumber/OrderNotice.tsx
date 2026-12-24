import type { RefObject } from "react";
import OutcomeNotice from "@/app/components/global/OutcomeNotice";
import type { CancelNotice } from "@/app/helpers/dashboard/cancelMyOrder";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type Props = { notice: CancelNotice; noticeRef: RefObject<HTMLDivElement | null> };

/* The answer to a cancel dialog, at the top of "Where your order is". */
export default function OrderNotice({ notice, noticeRef }: Props) {
  const t = useTranslation("myOrders.details");

  return (
    <OutcomeNotice tone={notice.kind} noticeRef={noticeRef} className="mb-6">
      {t.dialog[notice.text]}
    </OutcomeNotice>
  );
}
