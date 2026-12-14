import Link from "next/link";
import { cn } from "@/app/lib/global/utils";

type ToastProps = {
  message: string;
  visible: boolean;
  linkLabel?: string;
  linkHref?: string;
};

/*
  DESIGN.md, Toast: a Night Ink pill 24px above the bottom, centered, with
  one marigold link. Slides up (300ms spring) and announces itself politely.
  Stays in the DOM so the live region is ready before the first message.
*/
export default function Toast({ message, visible, linkLabel, linkHref }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "focus-on-dark fixed inset-x-0 bottom-6 z-50 mx-auto flex w-fit max-w-[calc(100%-32px)] items-center gap-3.5 rounded-full bg-night-ink px-[18px] py-3 text-[0.93rem] text-canvas-white",
        visible
          ? "visible translate-y-0 transition-transform duration-300 ease-spring"
          : "invisible translate-y-[160%] transition-[transform,visibility] duration-300 ease-spring [transition-delay:0s,300ms]",
      )}
    >
      <span>{message}</span>
      {message && linkLabel && linkHref && (
        <Link href={linkHref} className="shrink-0 font-bold whitespace-nowrap text-marigold">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
