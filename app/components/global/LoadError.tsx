"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import PillButton from "@/app/components/global/PillButton";

type LoadErrorProps = {
  title: ReactNode;
  body: ReactNode;
  tryAgain: string;
  busyLabel: string;
  onRetry: () => void | Promise<void>;
  /** For a retry whose end `onRetry` can't wait for, such as router.refresh() in a transition. */
  isRetrying?: boolean;
};

export default function LoadError({
  title,
  body,
  tryAgain,
  busyLabel,
  onRetry,
  isRetrying = false,
}: LoadErrorProps) {
  const [isWaiting, setIsWaiting] = useState(false);
  const busy = isWaiting || isRetrying;

  const retry = async () => {
    setIsWaiting(true);
    try {
      await onRetry();
    } finally {
      setIsWaiting(false);
    }
  };

  return (
    <section role="alert" className="rounded-xl border-2 border-error-brick p-9 max-sm:p-6">
      <h2 className="mb-1.5 text-[1.25rem] font-bold">{title}</h2>
      <p className="mb-4 text-dusk-ink">{body}</p>
      <PillButton variant="line" className="min-h-11" aria-busy={busy} disabled={busy} onClick={retry}>
        {busy ? busyLabel : tryAgain}
      </PillButton>
    </section>
  );
}
