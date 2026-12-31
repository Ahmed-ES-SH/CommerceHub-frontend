"use client";

import { Check, Languages } from "lucide-react";
import AccountPanel from "@/app/components/userDashboard/account/AccountPanel";
import AccountPanelHeading from "@/app/components/userDashboard/account/AccountPanelHeading";
import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import type useAccountLanguage from "@/app/hooks/dashboard/useAccountLanguage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { locales } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type AccountLanguagePanelProps = { language: ReturnType<typeof useAccountLanguage> };

/*
  "Language": two cards that are one group of radio buttons. Choosing one
  works at once. Each name carries its own language, so "العربية" is
  Arabic even on an English page.
*/
export default function AccountLanguagePanel({ language }: AccountLanguagePanelProps) {
  const t = useTranslation("account.language");
  const unsaved = useTranslation("common.unsaved");
  const locale = useLocale();

  return (
    <AccountPanel headingId="account-language-heading" tone="mist">
      <div className="flex flex-col gap-2">
        <AccountPanelHeading id="account-language-heading" icon={Languages}>
          {t.title}
        </AccountPanelHeading>
        <p className="m-0">{t.text}</p>
      </div>
      <fieldset
        disabled={language.busy}
        aria-labelledby="account-language-heading"
        className="m-0 grid min-w-0 flex-1 grid-cols-1 gap-4 border-0 p-0 min-[480px]:grid-cols-2"
      >
        {locales.map((code) => {
          const selected = code === locale;
          return (
            <label
              key={code}
              className={cn(
                "relative flex min-h-24 cursor-pointer flex-col items-start justify-end gap-1 rounded-xl border-2 border-night-ink p-5 text-start transition-colors duration-150 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-awning-cobalt has-disabled:cursor-wait min-[480px]:min-h-36",
                selected
                  ? "bg-night-ink text-canvas-white"
                  : "bg-canvas-white text-night-ink hover:bg-pavement",
              )}
            >
              <input
                type="radio"
                name="account-language"
                value={code}
                checked={selected}
                onChange={() => language.choose(code)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute end-4 top-4 grid size-7 place-items-center rounded-full border-2",
                  selected
                    ? "border-canvas-white bg-canvas-white text-night-ink"
                    : "border-night-ink bg-canvas-white",
                )}
              >
                {selected && <Check className="size-4" strokeWidth={3} focusable="false" />}
              </span>
              <span lang={code} className="font-heading text-[2rem] leading-tight font-extrabold">
                {t.names[code]}
              </span>
              <span className={cn("text-[0.92rem]", selected ? "text-ink-haze" : "text-dusk-ink")}>
                {t.directions[code]}
              </span>
            </label>
          );
        })}
      </fieldset>
      <ConfirmDialog
        open={language.asking}
        onOpenChange={language.closeAsking}
        title={unsaved.title}
        description={unsaved.description}
        confirmLabel={unsaved.confirm}
        cancelLabel={unsaved.cancel}
        closeLabel={unsaved.close}
        onConfirm={language.confirmAsking}
        busy={language.busy}
      />
    </AccountPanel>
  );
}
