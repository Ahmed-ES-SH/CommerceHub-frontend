import { Check, X } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import type { AdminStoreAction } from "@/app/helpers/dashboard/changeAdminStoreStatus";
import { firstName } from "@/app/helpers/dashboard/firstName";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";

/*
  The question about a waiting store: what each answer does, and the two
  answers. On a phone the answers stay side by side at the bottom of the screen.
*/
export default function AdminStoreReview({
  store,
  onAsk,
}: {
  store: AdminStoreDetails;
  onAsk: (action: AdminStoreAction) => void;
}) {
  const t = useTranslation("adminStores.details");

  return (
    <>
      <p className="font-heading text-[1.3rem] leading-tight font-extrabold wrap-anywhere">
        {richMessage(t.decision.question, { store: <bdi>{store.name}</bdi> })}
      </p>
      <ul className="flex flex-1 flex-col gap-3 text-[0.93rem]">
        <li className="flex items-start gap-3">
          <span className="grid size-8 flex-none place-items-center rounded-full bg-canvas-white text-night-ink">
            <Check className="size-[18px]" aria-hidden="true" focusable="false" />
          </span>
          <p>
            <strong>{t.decision.approveLead}</strong> {t.decision.approveText}
          </p>
        </li>
        <li className="flex items-start gap-3">
          <span className="grid size-8 flex-none place-items-center rounded-full bg-canvas-white text-error-brick">
            <X className="size-[18px]" aria-hidden="true" focusable="false" />
          </span>
          <p>
            <strong>{t.decision.rejectLead}</strong>{" "}
            {richMessage(t.decision.rejectText, { name: <bdi>{firstName(store.owner.name)}</bdi> })}
          </p>
        </li>
      </ul>
      <div className="flex flex-col gap-3 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-20 max-md:flex-row max-md:border-t max-md:border-kerb-line max-md:bg-canvas-white max-md:p-3">
        <PillButton
          variant="accent"
          onClick={() => onAsk("approve")}
          className="min-h-12 max-md:flex-1 max-md:px-2"
        >
          {t.dialogs.approve.confirm}
        </PillButton>
        <PillButton
          onClick={() => onAsk("reject")}
          className="min-h-12 border-error-brick bg-canvas-white text-error-brick hover:bg-error-brick hover:text-canvas-white max-md:flex-1 max-md:px-2"
        >
          {t.dialogs.reject.confirm}
        </PillButton>
      </div>
    </>
  );
}
