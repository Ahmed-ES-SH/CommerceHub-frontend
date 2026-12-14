"use client";

import { Copy } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { routes } from "@/app/lib/global/routes";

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
    const link = `${window.location.origin}${routes.store(locale, slug)}`;
    try {
      await navigator.clipboard.writeText(link);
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
