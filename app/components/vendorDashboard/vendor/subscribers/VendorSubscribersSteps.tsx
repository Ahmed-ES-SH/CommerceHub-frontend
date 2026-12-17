"use client";

import { useRef, useSyncExternalStore } from "react";
import { ChevronDown } from "lucide-react";
import { wereSubscribersExported } from "@/app/helpers/dashboard/subscribersExported";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

function subscribe(): () => void {
  return () => {};
}

/*
  How the list becomes a newsletter in three steps (build notes 21). The
  panel is open until the seller has exported once, then closed on later
  visits. An export during this visit never closes it while it is being read,
  so the first answer is kept for the whole visit.
*/
export default function VendorSubscribersSteps() {
  const t = useTranslation("subscribers.steps");
  const first = useRef<boolean | null>(null);
  const open = useSyncExternalStore(
    subscribe,
    () => {
      if (first.current === null) first.current = !wereSubscribersExported();
      return first.current;
    },
    () => false,
  );
  const steps = [t.export, t.open, t.link];

  return (
    <details
      open={open}
      className="group rounded-2xl border border-kerb-line bg-canvas-white"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-6 pt-6 pb-4 max-sm:px-4 max-sm:pt-4 max-sm:pb-3 [&::-webkit-details-marker]:hidden">
        <span className="font-heading text-[1.4rem] font-extrabold text-night-ink">{t.title}</span>
        <ChevronDown
          className="size-5 shrink-0 text-dusk-ink transition-transform group-open:rotate-180"
          aria-hidden="true"
          focusable="false"
        />
      </summary>
      <div className="flex flex-col gap-5 px-6 pb-6 max-sm:px-4 max-sm:pb-4">
        <p className="text-[0.96rem] text-night-ink">{t.text}</p>
        <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-full border-2 border-night-ink bg-canvas-white",
                  "font-heading text-sm font-extrabold text-night-ink",
                )}
              >
                {index + 1}
              </span>
              <div className="flex min-w-0 flex-col gap-0.5">
                <p className="font-bold text-night-ink">{title}</p>
                <p className="text-[0.9rem] text-dusk-ink">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </details>
  );
}
