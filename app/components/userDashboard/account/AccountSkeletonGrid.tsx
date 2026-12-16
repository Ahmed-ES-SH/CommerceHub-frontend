type AccountSkeletonGridProps = { label: string };

const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";
const rows = [
  "h-[480px] lg:col-span-4",
  "h-[480px] lg:col-span-2",
  "h-[380px] lg:col-span-3",
  "h-[380px] lg:col-span-3",
  "h-[300px] lg:col-span-4",
  "h-[300px] lg:col-span-2",
  "h-[420px] lg:col-span-6",
  "h-[280px] lg:col-span-6",
];

/*
  The loading frame of Account settings: room for the panels so the page
  does not jump when they arrive. Shared by the server fallback and the
  client placeholder.
*/
export default function AccountSkeletonGrid({ label }: AccountSkeletonGridProps) {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">{label}</span>
      <div className="grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-6">
        {rows.map((row, index) => (
          <div key={index} className={`${row} ${block}`} />
        ))}
      </div>
    </div>
  );
}
