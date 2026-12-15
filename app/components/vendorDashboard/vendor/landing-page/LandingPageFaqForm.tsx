"use client";

import { useState } from "react";
import PillButton from "@/app/components/global/PillButton";
import LandingPageAnnouncement from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageAnnouncement";
import LandingPageItemGroup from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageItemGroup";
import LandingPageQuestion from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageQuestion";
import LandingPageTextField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageTextField";
import { sectionFieldId } from "@/app/helpers/dashboard/landingPageFocus";
import { moveItem } from "@/app/helpers/dashboard/moveItem";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useSectionItems } from "@/app/hooks/dashboard/useSectionItems";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ItemPlaces, SectionFormProps } from "@/app/lib/dashboard/landingPageForm";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

const FIELD = "items";
const limits = storeSectionLimits.faq;

/*
  The fields of an FAQ (build notes 19). The questions have no id of their
  own, so the form gives each one a key that follows it through every change
  and never reaches the draft.
*/
export default function LandingPageFaqForm({
  form,
  data,
  onArrange,
  onChange,
}: SectionFormProps<"faq"> & {
  /** Adds, moves or removes questions, together with what the seller has left. */
  onArrange: (places: ItemPlaces) => void;
}) {
  const t = useTranslation("landingPage.questions");
  const fields = useTranslation("landingPage.fields");
  const locale = useLocale();
  const count = data.items.length;
  const places = data.items.map((_, index) => index);
  const [keys, setKeys] = useState(places);
  const list = useSectionItems(form.sectionId, FIELD, count);

  const full = count >= limits.items;
  const addId = sectionFieldId(form.sectionId, FIELD);
  const fullNoteId = `${addId}-full`;
  const questionId = (index: number) =>
    sectionFieldId(form.sectionId, `${FIELD}.${index}.question`);
  const questionName = (index: number) =>
    formatMessage(t.numbered, { number: formatNumber(index + 1, locale) });

  function arrange(next: ItemPlaces) {
    const newKey = Math.max(-1, ...keys) + 1;
    setKeys(next.map((was) => (was === null ? newKey : keys[was])));
    onArrange(next);
  }

  function add() {
    arrange([...places, null]);
    list.requestFocus([questionId(count)]);
  }

  function move(index: number, direction: "up" | "down") {
    const place = index + (direction === "up" ? -1 : 1);
    arrange(moveItem(places, index, place));
    list.itemMoved(questionName(index), place, direction);
  }

  function remove(index: number) {
    arrange(places.filter((place) => place !== index));
    list.itemRemoved(questionName(index), [questionId(index), questionId(index - 1), addId]);
  }

  return (
    <>
      <LandingPageTextField
        form={form}
        field="heading"
        label={fields.headingOptional}
        value={data.heading}
        limit={limits.heading}
        onChange={(heading) => onChange({ heading })}
      />
      <LandingPageItemGroup
        form={form}
        field={FIELD}
        label={t.label}
        counter={formatMessage(t.count, {
          count: formatNumber(count, locale),
          total: formatNumber(limits.items, locale),
        })}
      >
        {count > 0 && (
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {data.items.map((item, index) => (
              <LandingPageQuestion
                key={keys[index]}
                form={form}
                path={`${FIELD}.${index}`}
                name={questionName(index)}
                item={item}
                first={index === 0}
                last={index === count - 1}
                onChange={(change) =>
                  onChange({
                    items: data.items.map((other, place) =>
                      place === index ? { ...other, ...change } : other,
                    ),
                  })
                }
                onMove={(direction) => move(index, direction)}
                onRemove={() => remove(index)}
              />
            ))}
          </ul>
        )}
        <PillButton
          id={addId}
          variant="line"
          disabled={form.disabled || full}
          aria-describedby={full ? fullNoteId : undefined}
          onClick={add}
          className="min-h-11 w-full"
        >
          {t.add}
        </PillButton>
        {full && (
          <p id={fullNoteId} className="m-0 text-[0.9rem] text-dusk-ink">
            {formatMessage(t.full, { count: formatNumber(count, locale) })}
          </p>
        )}
        <LandingPageAnnouncement announcement={list.announcement} />
      </LandingPageItemGroup>
    </>
  );
}
