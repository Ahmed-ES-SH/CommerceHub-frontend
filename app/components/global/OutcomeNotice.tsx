import { CircleAlert, CircleCheck } from "lucide-react";
import type { ReactNode, RefObject } from "react";
import { cn } from "@/app/lib/global/utils";

type OutcomeNoticeProps = {
  /** "refusal": it didn't happen, or nobody can say that it did. */
  tone: "success" | "refusal";
  noticeRef: RefObject<HTMLDivElement | null>;
  className?: string;
  children: ReactNode;
};

/*
  How a change ended, said in the page after its dialog closed. It can take the
  focus, because the button that opened the dialog can be gone by then.
*/
export default function OutcomeNotice({ tone, noticeRef, className, children }: OutcomeNoticeProps) {
  const success = tone === "success";
  const Icon = success ? CircleCheck : CircleAlert;

  return (
    <div
      ref={noticeRef}
      tabIndex={-1}
      role={success ? "status" : "alert"}
      className={cn(
        "flex items-start gap-3 rounded-xl border-2 bg-canvas-white p-4 font-semibold text-night-ink",
        "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-night-ink",
        success ? "border-night-ink" : "border-error-brick",
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        focusable="false"
        className={cn("mt-0.5 size-5 shrink-0", success ? "text-night-ink" : "text-error-brick")}
      />
      <span>{children}</span>
    </div>
  );
}
