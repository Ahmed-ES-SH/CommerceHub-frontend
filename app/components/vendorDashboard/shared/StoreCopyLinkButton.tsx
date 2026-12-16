"use client";

import { Copy } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { storeLink } from "@/app/helpers/dashboard/storeLink";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";

type StoreCopyLinkButtonProps = {
  slug: string;
  label: string;
  copiedMessage: string;
  failedMessage: string;
};

/* "Copy link": the whole address of the shopfront, in the page's language. */
export default function StoreCopyLinkButton({
  slug,
  label,
  copiedMessage,
  failedMessage,
}: StoreCopyLinkButtonProps) {
  const locale = useLocale();
  const toast = useToast();

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(storeLink(locale, slug));
      toast.showToast(copiedMessage, null);
    } catch {
      toast.showToast(failedMessage, null);
    }
  }

  return (
    <PillButton variant="lineSmall" onClick={() => void copyLink()} className="flex-none gap-1.5">
      <Copy className="size-4" aria-hidden="true" focusable="false" />
      {label}
    </PillButton>
  );
}
