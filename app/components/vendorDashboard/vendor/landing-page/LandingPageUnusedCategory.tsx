"use client";

import { X } from "lucide-react";
import LandingPageHiddenNote from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageHiddenNote";
import LandingPageRoundButton from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageRoundButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* A chosen category without active products: the public page hides it (build notes 16). */
export default function LandingPageUnusedCategory({
  buttonId,
  name,
  disabled,
  onRemove,
}: {
  buttonId: string;
  name: string;
  disabled: boolean;
  onRemove: () => void;
}) {
  const t = useTranslation("landingPage.categories");
  const items = useTranslation("landingPage.items");

  return (
    <li className="flex items-center gap-2 rounded-xl border border-kerb-line py-2 ps-3 pe-1">
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <bdi className="text-[0.95rem] font-semibold wrap-anywhere">{name}</bdi>
        <LandingPageHiddenNote>{t.unused}</LandingPageHiddenNote>
      </span>
      <LandingPageRoundButton
        id={buttonId}
        label={formatMessage(items.remove, { name })}
        icon={X}
        disabled={disabled}
        onClick={onRemove}
      />
    </li>
  );
}
