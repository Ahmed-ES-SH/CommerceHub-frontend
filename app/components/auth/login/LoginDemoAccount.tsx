"use client";

import PillButton from "@/app/components/global/PillButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { DemoAccount } from "@/app/lib/global/demoAccounts";

type LoginDemoAccountProps = { account: DemoAccount; onUse: (account: DemoAccount) => void };

/*
  One demo account row: the role, what it can do, its credentials and a
  line button that fills the form. Credentials are left-to-right data in
  both languages, isolated so Arabic punctuation never scrambles them.
*/
export default function LoginDemoAccount({ account, onUse }: LoginDemoAccountProps) {
  const t = useTranslation("auth.demo");
  const role = t.roles[account.role];

  return (
    <li className="grid justify-items-start gap-x-6 gap-y-3.5 border-b border-kerb-line py-[22px] sm:grid-cols-[minmax(0,1fr)_auto]">
      <div className="min-w-0">
        <h3 className="m-0 text-[1.2rem] leading-tight font-bold">{role.name}</h3>
        <p className="m-0 mt-1.5 max-w-[46ch] text-[0.95rem] text-dusk-ink">{role.about}</p>
      </div>
      <dl className="m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-1 text-[0.95rem] sm:col-start-1">
        <dt className="text-dusk-ink">{t.email}</dt>
        <dd className="m-0 font-semibold [overflow-wrap:anywhere]">
          <bdi dir="ltr">{account.email}</bdi>
        </dd>
        <dt className="text-dusk-ink">{t.password}</dt>
        <dd className="m-0 font-semibold [overflow-wrap:anywhere]">
          <bdi dir="ltr">{account.password}</bdi>
        </dd>
      </dl>
      {/* Last in reading order (after the credentials it uses); beside the role from 560px. */}
      <PillButton variant="lineSmall" onClick={() => onUse(account)} className="sm:col-start-2 sm:row-start-1">
        {t.use}{" "}
        <span className="sr-only">{formatMessage(t.useAs, { role: role.name })}</span>
      </PillButton>
    </li>
  );
}
