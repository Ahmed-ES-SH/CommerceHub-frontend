"use client";

import { itemActionId } from "@/app/helpers/dashboard/landingPageFocus";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useAnnouncement } from "@/app/hooks/dashboard/useAnnouncement";
import useFocusRequest from "@/app/hooks/global/useFocusRequest";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  What follows a change in a section's own list, its products or its
  questions (build notes 19): where the focus goes, and what a screen reader
  hears. Items are known by their place, like the fields of the draft.
*/
export function useSectionItems(sectionId: string, list: string, count: number) {
  const moved = useTranslation("landingPage.sections.moved");
  const removed = useTranslation("landingPage.items.removed");
  const locale = useLocale();
  const requestFocus = useFocusRequest();
  const { announcement, announce } = useAnnouncement();

  /** The same arrow keeps the focus, or the other one at an end of the list, where it is disabled. */
  function itemMoved(name: string, place: number, direction: "up" | "down") {
    const atEnd = place === 0 ? "down" : place === count - 1 ? "up" : direction;
    requestFocus([itemActionId(sectionId, `${list}.${place}`, atEnd)]);
    announce(
      formatMessage(moved, {
        name,
        place: formatNumber(place + 1, locale),
        total: formatNumber(count, locale),
      }),
    );
  }

  /** `targets` are ids in order of preference: the neighbours, then what always stays. */
  function itemRemoved(name: string, targets: string[]) {
    requestFocus(targets);
    announce(formatMessage(removed, { name }));
  }

  return { announcement, itemMoved, itemRemoved, requestFocus };
}
