export default function CartSubtotal({ subtotal, label, taxNote }: {
  subtotal: string;
  label: string;
  taxNote: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <p className="font-semibold text-dusk-ink">{label}</p>
      <p className="text-4xl font-bold leading-none text-night-ink tnum">
        <bdi dir="ltr">{subtotal}</bdi>
      </p>
      <p className="text-sm text-dusk-ink">{taxNote}</p>
    </div>
  );
}
