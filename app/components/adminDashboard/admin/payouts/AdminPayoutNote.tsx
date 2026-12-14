import { useTranslation } from "@/app/hooks/global/useTranslations";

/* What the admin wrote for the store, in its own script and with its own line breaks. */
export default function AdminPayoutNote({ note }: { note: string | null }) {
  const t = useTranslation("payouts.list");
  if (!note) return <p className="text-dusk-ink">{t.noNote}</p>;

  return (
    <p dir="auto" className="max-w-[60ch] whitespace-pre-line wrap-anywhere">
      {note}
    </p>
  );
}
