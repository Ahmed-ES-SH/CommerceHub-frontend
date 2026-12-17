"use client";

import { MapPin } from "lucide-react";
import AccountPanel from "@/app/components/userDashboard/account/AccountPanel";
import AccountPanelHeading from "@/app/components/userDashboard/account/AccountPanelHeading";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const addressKeys = ["home", "work"] as const;

/*
  "Saved addresses": the shopper's delivery addresses, with the default one
  marked in words.

  SWAP POINT: the streets are sample texts until the API stores addresses.
*/
export default function AccountAddressPanel({ recipientName }: { recipientName: string }) {
  const t = useTranslation("account.addresses");

  return (
    <AccountPanel headingId="account-addresses-heading" tone="white">
      <div className="flex flex-col gap-2">
        <AccountPanelHeading id="account-addresses-heading" icon={MapPin}>
          {t.title}
        </AccountPanelHeading>
        <p className="m-0 text-[1.02rem] text-dusk-ink">{t.text}</p>
      </div>
      <ul className="-my-2 flex flex-1 flex-col divide-y divide-kerb-line">
        {addressKeys.map((key, index) => {
          const address = t.items[key];
          return (
            <li key={key} className="py-4">
              <p className="m-0 flex flex-wrap items-center gap-2 font-bold">
                <span>{address.label}</span>
                {index === 0 && (
                  <span className="rounded-full bg-night-ink px-2.5 py-1 text-[0.75rem] leading-none font-bold text-canvas-white">
                    {t.defaultLabel}
                  </span>
                )}
              </p>
              <p className="m-0 mt-1 text-[0.95rem] text-night-ink">
                <bdi>{recipientName}</bdi>
              </p>
              <p className="m-0 text-[0.92rem] text-dusk-ink">
                <bdi>{address.line}</bdi>
              </p>
              <p className="m-0 text-[0.92rem] text-dusk-ink">
                <bdi>{address.city}</bdi>
              </p>
            </li>
          );
        })}
      </ul>
      <p className="m-0 mt-auto text-[0.9rem] text-dusk-ink">{t.note}</p>
    </AccountPanel>
  );
}
