"use client";

import { ChevronDown, User } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { accountTriggerClass } from "@/app/lib/global/accountMenu";
import { cn } from "@/app/lib/global/utils";

/*
  The empty space the header keeps while it does not know who is signed in:
  as wide as "Account", so the header does not move when the answer comes.
*/
export default function AccountMenuPlaceholder() {
  const t = useTranslation("common.account");

  return (
    <span
      aria-hidden="true"
      className={cn(accountTriggerClass, "inline-flex invisible pointer-events-none select-none")}
    >
      <User className="size-5 flex-none" aria-hidden="true" />
      <span className="max-sm:sr-only">{t.account}</span>
      <ChevronDown className="size-5 flex-none max-sm:hidden" aria-hidden="true" />
    </span>
  );
}
