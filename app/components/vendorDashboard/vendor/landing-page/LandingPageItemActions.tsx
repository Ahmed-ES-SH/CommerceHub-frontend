"use client";

import { ChevronDown, ChevronUp, X } from "lucide-react";
import LandingPageRoundButton from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageRoundButton";
import { itemActionId } from "@/app/helpers/dashboard/landingPageFocus";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormFields } from "@/app/lib/dashboard/landingPageForm";

/* Up, down and remove for one product or question of a section (build notes 19). */
export default function LandingPageItemActions({
  form,
  path,
  name,
  first,
  last,
  onMove,
  onRemove,
}: {
  form: SectionFormFields;
  /** The item's path in the section's props, such as "items.2". */
  path: string;
  name: string;
  first: boolean;
  last: boolean;
  onMove: (direction: "up" | "down") => void;
  onRemove: () => void;
}) {
  const moves = useTranslation("landingPage.sections");
  const t = useTranslation("landingPage.items");

  return (
    <span className="ms-auto flex shrink-0 items-center gap-0.5">
      <LandingPageRoundButton
        id={itemActionId(form.sectionId, path, "up")}
        label={formatMessage(moves.moveUp, { name })}
        icon={ChevronUp}
        disabled={form.disabled || first}
        onClick={() => onMove("up")}
      />
      <LandingPageRoundButton
        id={itemActionId(form.sectionId, path, "down")}
        label={formatMessage(moves.moveDown, { name })}
        icon={ChevronDown}
        disabled={form.disabled || last}
        onClick={() => onMove("down")}
      />
      <LandingPageRoundButton
        id={itemActionId(form.sectionId, path, "remove")}
        label={formatMessage(t.remove, { name })}
        icon={X}
        disabled={form.disabled}
        onClick={onRemove}
      />
    </span>
  );
}
