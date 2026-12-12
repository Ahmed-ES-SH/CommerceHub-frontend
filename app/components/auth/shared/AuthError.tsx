import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

type AuthErrorProps = { id?: string; className?: string; children: ReactNode };

/*
  A validation message in Error Brick (DESIGN.md, Inputs / Fields). The mark
  repeats the color in shape, so the error never relies on color alone. The
  words name the problem and the fix; they never apologize.
*/
export default function AuthError({ id, className, children }: AuthErrorProps) {
  return (
    <p id={id} className={cn("m-0 flex items-start gap-2 text-[0.9rem] font-semibold text-error-brick", className)}>
      <svg viewBox="0 0 16 16" className="mt-[0.2em] size-4 shrink-0" aria-hidden="true" focusable="false">
        <circle cx="8" cy="8" r="7" className="fill-current" />
        <path d="M8 4.2v4.6" className="stroke-canvas-white" strokeWidth={1.8} strokeLinecap="round" />
        <circle cx="8" cy="11.6" r="1.05" className="fill-canvas-white" />
      </svg>
      <span>{children}</span>
    </p>
  );
}
