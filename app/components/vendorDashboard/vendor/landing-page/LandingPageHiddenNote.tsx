import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

/* Why shoppers don't see a chosen product or category; the public page skips it. */
export default function LandingPageHiddenNote({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-start gap-1.5 text-[0.85rem] font-semibold text-error-brick">
      <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
      <span>{children}</span>
    </span>
  );
}
