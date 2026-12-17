"use client";

import { Copy } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* Copies the order number for pasting into a chat or a payment tool. */
export default function AdminOrderCopyNumber({ number }: { number: string }) {
  const t = useTranslation("adminOrderDetails.copy");
  const { showToast } = useToast();

  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(number);
      showToast(t.copied, null);
    } catch {
      showToast(t.failed, null);
    }
  }

  return (
    <PillButton
      type="button"
      variant="line"
      aria-label={t.label}
      className="min-h-11"
      onClick={copy}
    >
      <Copy className="size-4" aria-hidden="true" focusable="false" />
      {t.button}
    </PillButton>
  );
}
