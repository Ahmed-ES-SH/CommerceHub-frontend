import { Check } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type UnsubscribeDonePanelProps = {
  email: string;
  /** The store's name, when it still exists. */
  storeName: string | null;
  /** The store's page; null for a suspended or deleted store. */
  storeHref: string | null;
  homeHref: string;
};

/*
  The result (build notes 21): the address is off the list. The words never
  say whether it was on the list before, so an unknown address reads the same
  as a known one.
*/
export default function UnsubscribeDonePanel({ email, storeName, storeHref, homeHref }: UnsubscribeDonePanelProps) {
  const t = useTranslation("unsubscribe.done");

  return (
    <div className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-canvas-white p-8 max-sm:p-5">
      <div className="flex flex-col gap-4">
        <span aria-hidden="true" className="grid size-[72px] place-items-center rounded-full bg-marigold max-sm:size-14">
          <Check className="size-9 text-night-ink max-sm:size-7" strokeWidth={3} />
        </span>
        <div className="flex flex-col gap-1.5">
          <p className="font-heading text-[1.75rem] leading-tight font-extrabold break-words text-night-ink max-sm:text-[1.4rem]">
            {richMessage(t.emailOffList, { email: <bdi dir="ltr">{email}</bdi> })}
          </p>
          <p className="pt-1 text-[1.02rem] text-night-ink">
            {storeName
              ? richMessage(t.storeNote, { store: <bdi>{storeName}</bdi> })
              : t.deletedNote}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {storeName && storeHref ? (
          <>
            <PillLink href={storeHref} variant="accent" className="min-h-12 w-full">
              {richMessage(t.visit, { store: <bdi>{storeName}</bdi> })}
            </PillLink>
            <PillLink href={homeHref} className="min-h-12 w-full">
              {t.goHome}
            </PillLink>
          </>
        ) : (
          <PillLink href={homeHref} variant="accent" className="min-h-12 w-full">
            {t.goHome}
          </PillLink>
        )}
      </div>
    </div>
  );
}
