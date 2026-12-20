/* The small quiet tag beside the logo of a dashboard that says whose it is: "Admin". */
export default function DashboardRoleTag({ label }: { label: string }) {
  return (
    <span className="inline-flex h-8 flex-none items-center rounded-full bg-pavement-deep px-3 text-sm font-semibold whitespace-nowrap">
      {label}
    </span>
  );
}
