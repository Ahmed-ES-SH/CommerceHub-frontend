import { useTranslation } from "@/app/hooks/global/useTranslations";

/* The bank's reference, which reads left to right in both languages. */
export default function AdminPayoutReference({ reference }: { reference: string | null }) {
  const t = useTranslation("payouts.list");
  if (!reference) return <span className="text-dusk-ink">{t.noReference}</span>;

  return (
    <bdi dir="ltr" className="tnum wrap-anywhere">
      {reference}
    </bdi>
  );
}
