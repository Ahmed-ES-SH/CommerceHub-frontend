import { CircleAlert } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { featuredActionFailure } from "@/app/helpers/dashboard/adminFeaturedView";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeaturedDecisions";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type {
  AdminFeaturedDecision,
  AdminFeaturedPlace,
  AdminFeaturedPress,
  AdminFeaturedProduct,
} from "@/app/lib/dashboard/adminFeaturedTypes";
import { cn } from "@/app/lib/global/utils";

/*
  The buttons of one product, with the message when a decision that acts at
  once wasn't saved. They are never `disabled`, because a disabled button
  loses the focus; the hook ignores a press while a request runs.
*/
export default function AdminFeaturedActions({
  product,
  place,
  decisions,
  board,
}: {
  product: AdminFeaturedProduct;
  place: AdminFeaturedPlace;
  decisions: AdminFeaturedDecision[];
  board: AdminFeaturedState;
}) {
  const t = useTranslation("featured.actions");
  const { busy: locked, pending, failed, open, press } = board;
  const onDark = place === "next";
  const isHere = (other: AdminFeaturedPress | null) => other?.product.id === product.id && other.place === place;
  const showFailure = isHere(failed) && !open && failed?.place !== "search";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {decisions.map((decision) => {
        const busy = isHere(pending) && pending?.decision === decision;
        return (
          <PillButton
            key={decision}
            variant={onDark && decision === "approve" ? "accent" : "line"}
            aria-disabled={locked}
            aria-busy={busy}
            onClick={() => press({ product, decision, place })}
            className={cn(
              "min-h-11",
              onDark &&
                decision === "reject" &&
                "border-canvas-white text-canvas-white hover:bg-canvas-white hover:text-night-ink",
            )}
          >
            {busy ? t[decision].busy : t[decision].label}
            <span className="sr-only">
              {" "}
              <bdi>{product.name}</bdi>
            </span>
          </PillButton>
        );
      })}
      {failed && showFailure && (
        <p
          className={cn(
            "flex basis-full items-start gap-2 text-[0.9rem] font-semibold",
            onDark ? "text-canvas-white" : "text-error-brick",
          )}
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
          <span>{featuredActionFailure(t[failed.decision].failed, failed.product)}</span>
        </p>
      )}
    </div>
  );
}
