import { Clock, Undo2, User } from "lucide-react";
import LocalTime from "@/app/components/global/LocalTime";
import PillLink from "@/app/components/global/PillLink";
import StoreFrontPreview from "@/app/components/global/StoreFrontPreview";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminStoreRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  One waiting store: its shopfront with the shutter down, who sent it and
  when, and whether it is the first time. The window shows only the store's
  tint, because the store list does not return product photos yet. The first
  card carries the one marigold button of the panel.
*/
export default function AdminStoresQueueCard({
  locale,
  store,
  scenario,
  alone,
  first,
}: {
  locale: Locale;
  store: AdminStoreRow;
  scenario: string;
  /** With one card, the shopfront sits beside the text. */
  alone: boolean;
  first: boolean;
}) {
  const t = getTranslations(locale, "adminStores").queue;

  return (
    <article
      className={cn(
        "flex w-full flex-col justify-between gap-4 rounded-2xl bg-canvas-white p-5 text-night-ink",
        alone && "md:flex-row md:items-stretch md:gap-8",
      )}
    >
      <div className={cn("flex flex-col gap-4", alone && "md:w-72 md:flex-none")}>
        <StoreFrontPreview
          name={store.name}
          color={store.theme.primary_color}
          face={store.theme.face}
          openingSoon={t.openingSoon}
          className="h-[200px]"
        />
        {!alone && <QueueName store={store} />}
      </div>
      <div className={cn("flex flex-col gap-3", alone && "md:min-w-0 md:flex-1 md:justify-between")}>
        {alone && <QueueName store={store} />}
        <ul className="flex flex-col gap-1.5 text-[0.88rem]">
          <li className="flex items-center gap-2 font-semibold">
            <User className="size-[18px] flex-none text-dusk-ink" aria-hidden="true" focusable="false" />
            <bdi>{store.owner_name}</bdi>
          </li>
          <li className="flex flex-wrap items-center gap-x-1.5 text-dusk-ink">
            <Clock className="size-[18px] flex-none" aria-hidden="true" focusable="false" />
            <span>{store.sent_again ? t.sentAgain : t.sent}</span>
            <LocalTime iso={store.last_submitted_at} locale={locale} kind="dateTime" />
          </li>
        </ul>
        <p
          className={cn(
            "inline-flex min-h-7 w-fit items-center gap-1.5 rounded-full border px-3 text-[0.8rem] font-semibold",
            store.sent_again ? "border-night-ink text-night-ink" : "border-kerb-line text-dusk-ink",
          )}
        >
          {store.sent_again && <Undo2 className="size-[15px] flex-none rtl:-scale-x-100" aria-hidden="true" focusable="false" />}
          {store.sent_again ? t.sentAgainAfterRejection : t.firstTime}
        </p>
        <PillLink
          href={withScenario(routes.admin.store(locale, store.id), scenario)}
          variant={first ? "accent" : "line"}
          className="min-h-11 w-full"
        >
          {t.review}
          <span className="sr-only"> <bdi>{store.name}</bdi></span>
        </PillLink>
      </div>
    </article>
  );
}

function QueueName({ store }: { store: AdminStoreRow }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-[1.25rem] leading-tight font-extrabold">
        <bdi>{store.name}</bdi>
      </h3>
      <p className="text-[0.92rem] text-dusk-ink">
        <bdi>{store.description}</bdi>
      </p>
    </div>
  );
}
