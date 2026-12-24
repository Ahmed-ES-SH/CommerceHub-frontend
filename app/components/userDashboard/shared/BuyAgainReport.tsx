"use client";

import DialogShell from "@/app/components/global/DialogShell";
import PillLink from "@/app/components/global/PillLink";
import type { BuyAgainLine, BuyAgainOutcome } from "@/app/helpers/dashboard/buyAgain";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";

type Props = { lines: BuyAgainLine[]; open: boolean; onClose: () => void };

/* What "Buy again" did with each item, when it couldn't add all of the order as it was. */
export default function BuyAgainReport({ lines, open, onClose }: Props) {
  const locale = useLocale();
  const t = useTranslation("myOrders");
  const text = t.buyAgainResult;

  function group(title: string, kinds: BuyAgainOutcome["kind"][]) {
    return { title, lines: lines.filter(({ outcome }) => kinds.includes(outcome.kind)) };
  }
  const groups = [
    group(text.addedList, ["added"]),
    group(text.fewerList, ["fewer", "limited"]),
    group(text.unavailableList, ["unavailable"]),
    group(text.cartFullList, ["cartFull"]),
    group(text.unconfirmedList, ["unconfirmed"]),
  ].filter((entry) => entry.lines.length > 0);
  const addedSome = lines.some(({ outcome }) => ["added", "fewer", "limited"].includes(outcome.kind));

  function describe({ item, outcome }: BuyAgainLine) {
    const product = isolate(
      item.variant_title ? `${item.product_name} (${item.variant_title})` : item.product_name,
    );
    if (outcome.kind === "fewer") return formatMessage(text.onlyAdded, { product, quantity: outcome.quantity });
    if (outcome.kind === "limited") return formatMessage(text.cartHolds, { product, quantity: outcome.quantity });
    return product;
  }

  return (
    // An order window lets clicks through to its link and aligns its end group to the end;
    // the dialog must take the clicks and align its own text.
    <div className="pointer-events-auto contents text-start">
      <DialogShell
        mode="choices"
        open={open}
        onOpenChange={(next) => { if (!next) onClose(); }}
        title={addedSome ? text.partTitle : text.noneTitle}
        cancelLabel={text.close}
        closeLabel={text.close}
      >
        <div className="flex flex-col gap-4 text-[0.95rem]">
          {groups.map((entry) => (
            <div key={entry.title} className="flex flex-col gap-1">
              <h3 className="font-bold">{entry.title}</h3>
              <ul className="flex flex-col gap-0.5">
                {entry.lines.map((line) => (
                  <li key={line.item.id} className="break-words">{describe(line)}</li>
                ))}
              </ul>
            </div>
          ))}
          <PillLink variant="accent" href={routes.cart(locale)} onClick={onClose} className="self-start">
            {t.goToCart}
          </PillLink>
        </div>
      </DialogShell>
    </div>
  );
}
