"use client";

import { useEffect, useRef } from "react";
import PillButton from "@/app/components/global/PillButton";
import { skipLeaveWarning } from "@/app/helpers/global/skipLeaveWarning";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* What was typed here can't be saved any more, so there is no leave warning. */
function loadNewestVersion() {
  skipLeaveWarning();
  window.location.reload();
}

/*
  Why the builder stopped saving and can't be edited any more. It is read out,
  and it takes the focus when the control that had it is gone or turned off.
*/
export default function LandingPageNotice({ halt }: { halt: "conflict" | "notWritable" }) {
  const t = useTranslation("landingPage.notices");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Later than this render: a dialog that closes with it first gives the focus back.
    const timer = setTimeout(() => {
      const active = document.activeElement;
      if (!active || active === document.body || active.matches(":disabled")) ref.current?.focus();
    });
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={ref}
      role="alert"
      tabIndex={-1}
      className="flex flex-col items-start gap-3 rounded-2xl border-[1.5px] border-error-brick bg-canvas-white p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="m-0 text-[0.95rem] font-semibold">{halt === "conflict" ? t.conflict : t.readOnly}</p>
      {halt === "conflict" && (
        <PillButton variant="accent" onClick={loadNewestVersion} className="min-h-11 shrink-0">
          {t.loadNewest}
        </PillButton>
      )}
    </div>
  );
}
