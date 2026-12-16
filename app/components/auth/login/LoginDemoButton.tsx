"use client";

import { UsersRound } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { DEMO_ACCOUNTS_HASH } from "@/app/lib/global/routes";

type LoginDemoButtonProps = { onClick: () => void };

/*
  The demo accounts opener: one line button under "Sign in". Marigold stays
  the single primary action, so this one keeps the Night Ink outline of every
  other line action, with its two lines of label. Its id is where a link to
  the demo accounts scrolls.
*/
export default function LoginDemoButton({ onClick }: LoginDemoButtonProps) {
  const t = useTranslation("auth.login");

  return (
    <button
      id={DEMO_ACCOUNTS_HASH.slice(1)}
      type="button"
      aria-haspopup="dialog"
      onClick={onClick}
      className="flex min-h-11 w-full scroll-mt-20 cursor-pointer items-center gap-3 rounded-full border-2 border-night-ink bg-transparent px-5 py-3 text-start text-night-ink transition-colors duration-150 hover:bg-pavement"
    >
      <UsersRound className="size-5 shrink-0" aria-hidden="true" focusable="false" />
      <span className="grid gap-0.5">
        <span className="text-[0.95rem] leading-tight font-bold">{t.demoCta}</span>
        <span className="text-[0.82rem] leading-tight text-dusk-ink">{t.demoCtaHint}</span>
      </span>
    </button>
  );
}
