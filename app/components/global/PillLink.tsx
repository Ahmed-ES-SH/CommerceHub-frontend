import Link from "next/link";
import type { ComponentProps } from "react";
import { pillButton, pillContentClass, type PillVariant } from "@/app/lib/global/pillButton";
import { cn } from "@/app/lib/global/utils";

type PillLinkProps = ComponentProps<typeof Link> & { variant?: PillVariant };

// A pill-shaped link for navigation actions ("Visit", "Open a store").
// Children sit in one <span>: see pillContentClass for icons and <bdi> names.
export default function PillLink({ variant, className, children, ...props }: PillLinkProps) {
  return (
    <Link className={cn(pillButton({ variant }), "gap-1.5", className)} {...props}>
      <span className={pillContentClass}>{children}</span>
    </Link>
  );
}
