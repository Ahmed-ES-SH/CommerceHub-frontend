import type { ComponentProps } from "react";
import { pillButton, type PillVariant } from "@/app/lib/global/pillButton";
import { cn } from "@/app/lib/global/utils";

type PillButtonProps = ComponentProps<"button"> & { variant?: PillVariant };

// A pill <button> (DESIGN.md, Buttons): accent, line or lineSmall.
// Children sit in one <span> so spaces around inline parts (a <bdi> name) survive flex layout.
export default function PillButton({ variant, className, type = "button", children, ...props }: PillButtonProps) {
  return (
    <button type={type} className={cn(pillButton({ variant }), className)} {...props}>
      <span>{children}</span>
    </button>
  );
}
