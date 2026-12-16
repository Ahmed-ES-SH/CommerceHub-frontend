import type { ComponentProps } from "react";
import { pillButton, pillContentClass, type PillVariant } from "@/app/lib/global/pillButton";
import { cn } from "@/app/lib/global/utils";

type PillButtonProps = ComponentProps<"button"> & { variant?: PillVariant };

// A pill <button> (DESIGN.md, Buttons): accent, line, lineSmall or quiet.
// Children sit in one <span>: see pillContentClass for icons and <bdi> names.
export default function PillButton({ variant, className, type = "button", children, ...props }: PillButtonProps) {
  return (
    <button type={type} className={cn(pillButton({ variant }), "gap-1.5", className)} {...props}>
      <span className={pillContentClass}>{children}</span>
    </button>
  );
}
