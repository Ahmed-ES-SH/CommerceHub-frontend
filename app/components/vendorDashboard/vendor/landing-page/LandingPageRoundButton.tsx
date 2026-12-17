import type { LucideIcon } from "lucide-react";
import { cn } from "@/app/lib/global/utils";

/* A 32px circle with a 44px place to hit it (DESIGN.md, Touch targets). */
export default function LandingPageRoundButton({
  id,
  label,
  icon: Icon,
  disabled,
  onClick,
  className,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  disabled: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      id={id}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "grid size-11 cursor-pointer place-items-center rounded-full disabled:cursor-not-allowed disabled:opacity-40 disabled:[&>span]:border-kerb-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-awning-cobalt",
        className,
      )}
    >
      <span className="grid size-8 place-items-center rounded-full border border-night-ink bg-canvas-white">
        <Icon className="size-4" aria-hidden="true" focusable="false" />
      </span>
    </button>
  );
}
