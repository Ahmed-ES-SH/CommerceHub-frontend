"use client";

import { useSession } from "@/app/hooks/global/useSession";
import { cn } from "@/app/lib/global/utils";

/*
  The small quiet tag beside the logo of a dashboard. The dashboards are open
  to everyone while they run on sample data, so a visitor who is not signed in
  reads that this is the demo; a signed-in person reads the role, if there is
  one to name. Until that is known the tag keeps its place and stays hidden.
*/
export default function DashboardRoleTag({
  demoLabel,
  roleLabel,
  className,
}: {
  /** For a visitor who is not signed in: "Demo store". */
  demoLabel: string;
  /** For a signed-in person: "Admin". Without it, they get no tag. */
  roleLabel?: string;
  className?: string;
}) {
  const { status } = useSession();
  const label = status === "signedIn" ? roleLabel : demoLabel;

  if (!label) return null;

  return (
    <span
      className={cn(
        "inline-flex h-8 flex-none items-center rounded-full bg-pavement-deep px-3 text-sm font-semibold whitespace-nowrap",
        status === "unknown" && "invisible",
        className,
      )}
    >
      {label}
    </span>
  );
}
