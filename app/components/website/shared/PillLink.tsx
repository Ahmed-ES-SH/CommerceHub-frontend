import Link from "next/link";
import type { ComponentProps } from "react";
import { pillButton, type PillVariant } from "@/app/lib/global/pillButton";
import { cn } from "@/app/lib/global/utils";

type PillLinkProps = ComponentProps<typeof Link> & { variant?: PillVariant };

// A pill-shaped link for navigation actions ("Visit", "Open a store").
// Children sit in one <span> so spaces around inline parts (a <bdi> name) survive flex layout.
export default function PillLink({ variant, className, children, ...props }: PillLinkProps) {
  return (
    <Link className={cn(pillButton({ variant }), className)} {...props}>
      <span>{children}</span>
    </Link>
  );
}
