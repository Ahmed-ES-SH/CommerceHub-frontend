import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

type AccountPanelProps = {
  /** The id of the panel's h2, so the section has its name. */
  headingId: string;
  tone: "white" | "night" | "mist";
  children: ReactNode;
};

const tones = {
  white: "bg-canvas-white text-night-ink",
  night: "bg-night-ink text-canvas-white focus-on-dark",
  mist: "bg-awning-mist text-night-ink",
} as const;

/* One panel of the Account settings street: a card standing on the kerb. */
export default function AccountPanel({ headingId, tone, children }: AccountPanelProps) {
  return (
    <section aria-labelledby={headingId} className="flex h-full w-full min-w-0 flex-col">
      <div className={cn("flex flex-1 flex-col gap-6 rounded-t-2xl p-8 max-sm:p-6", tones[tone])}>
        {children}
      </div>
      <div className="kerb -ms-1.5 w-[calc(100%+12px)]" aria-hidden="true" />
    </section>
  );
}
