"use client";

import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { possessive } from "@/app/helpers/global/possessive";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";

type StreetNoteProps = {
  stores: StoreCard[];
  openSlug: string;
  /** The settled search term, or "" when nothing is searched. */
  term: string;
  hitsByStore: Record<string, ProductCard[]>;
  /** Where "See every match" leads: the results grid on this page. */
  matchesHref: string;
};

/*
  The street note (DESIGN.md, The Street): a polite live line under the kerb
  that always says what the street shows, with "Demo stores and stock."
*/
export default function StreetNote({ stores, openSlug, term, hitsByStore, matchesHref }: StreetNoteProps) {
  const locale = useLocale();
  const t = useTranslation("street");
  const quote = useTranslation("common.search.quote");
  const storeCount = useTranslation("common.store.stores");

  const open = stores.find((store) => store.slug === openSlug);
  const name = open?.name ?? "";
  const storeValues = {
    store: <bdi>{name}</bdi>,
    storePossessive: <bdi>{possessive(name, locale)}</bdi>,
  };
  const quoted = <bdi>{formatMessage(quote, { term })}</bdi>;
  const selling = stores.filter((store) => hitsByStore[store.slug]?.length).length;

  let note;
  if (!term) {
    note = richMessage(t.noteIdle, {
      stores: formatPlural(storeCount, stores.length, locale),
      store: <b>{storeValues.store}</b>,
      storePossessive: <b>{storeValues.storePossessive}</b>,
    });
  } else if (!selling) {
    note = richMessage(t.noteNone, { term: quoted });
  } else {
    note = (
      <>
        <b className="tnum">
          {richMessage(t.noteMatches, {
            term: quoted,
            count: formatNumber(selling, locale),
            total: formatNumber(stores.length, locale),
          })}
        </b>{" "}
        {richMessage(t.noteLooking, storeValues)}{" "}
        <a href={matchesHref} className="font-semibold text-awning-cobalt underline underline-offset-4 pointer-coarse:py-2.5">
          {t.seeMatches}
        </a>
      </>
    );
  }

  return (
    <p className="mt-3 flex flex-wrap justify-between gap-4 text-[0.95rem] text-dusk-ink">
      <span aria-live="polite" className="min-w-0 wrap-anywhere [&_b]:text-night-ink">
        {note}
      </span>
      <span>{t.demo}</span>
    </p>
  );
}
