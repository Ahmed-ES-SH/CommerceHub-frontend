import Link from "next/link";

type SiteLogoProps = { href: string; label: string };

// The wordmark: the bag mark (marigold handle, white body, cobalt slot) and
// "CommerceHub" in Anybody 850 at 120% width (DESIGN.md, Navigation).
export default function SiteLogo({ href, label }: SiteLogoProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex shrink-0 items-center gap-2.5 font-heading text-[1.28rem] font-[850] tracking-[-0.01em] no-underline [font-stretch:120%]"
    >
      <svg viewBox="0 0 32 32" className="size-[30px]" aria-hidden="true" focusable="false">
        <path d="M9 12V9a7 7 0 0 1 14 0v3" className="fill-none stroke-marigold" strokeWidth={3} strokeLinecap="round" />
        <path d="M5 12h22l-2 16H7z" className="fill-canvas-white" />
        <path d="M12 19h8" className="stroke-awning-cobalt-deep" strokeWidth={2.4} strokeLinecap="round" />
      </svg>
      <span lang="en" dir="ltr">
        CommerceHub
      </span>
    </Link>
  );
}
