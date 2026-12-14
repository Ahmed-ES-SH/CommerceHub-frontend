import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { isolate } from "@/app/helpers/global/isolate";
import type { AdminPayoutMessages } from "@/app/lib/dashboard/adminPayoutSchema";
import type { AdminPayoutBalance } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

/** <Money> for texts that cannot hold markup: the amount reads left to right in both languages. */
export function moneyText(cents: number, locale: Locale): string {
  return `\u2066${formatMoney(cents, locale)}\u2069`;
}

/** The words of the payout form's checks, in the page's language. */
export function adminPayoutMessages(texts: Messages["payouts"]["errors"], locale: Locale) {
  const withBalance = (template: string) => (balance: AdminPayoutBalance) =>
    formatMessage(template, {
      store: isolate(balance.store.name),
      amount: moneyText(balance.available_cents, locale),
    });
  return {
    noStore: texts.noStore,
    notAboveZero: texts.notAboveZero,
    unreadable: texts.unreadable,
    aboveBalance: withBalance(texts.aboveBalance),
    balanceChanged: withBalance(texts.balanceChanged),
    referenceTooLong: texts.referenceTooLong,
    noteTooLong: texts.noteTooLong,
  } satisfies AdminPayoutMessages & { balanceChanged: AdminPayoutMessages["aboveBalance"] };
}
