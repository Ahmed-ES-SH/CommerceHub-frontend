"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useState } from "react";
import {
  couponNotChangedMessage,
  turnedOnMessage,
  type CouponClock,
} from "@/app/helpers/dashboard/couponText";
import { focusCouponTarget } from "@/app/helpers/dashboard/couponsFocus";
import {
  deleteVendorCoupon,
  type DeleteVendorCouponResult,
} from "@/app/helpers/dashboard/deleteVendorCoupon";
import { reloadStalePage } from "@/app/helpers/dashboard/reloadStalePage";
import {
  setVendorCouponActive,
  type SetVendorCouponActiveResult,
} from "@/app/helpers/dashboard/setVendorCouponActive";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useChangeThenRefresh } from "@/app/hooks/dashboard/useChangeThenRefresh";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon, VendorCouponList } from "@/app/lib/dashboard/couponTypes";

type Toggle = {
  kind: "toggle";
  coupon: Coupon;
  fromMenu: boolean;
  result: SetVendorCouponActiveResult;
};

type Deletion = {
  kind: "delete";
  coupon: Coupon;
  /** The row that takes the focus when this one is gone. */
  neighbourId: string | undefined;
  result: DeleteVendorCouponResult;
};

/** The page is read again unless nothing can have changed, or it is about to load anew. */
function readsAgain(result: Toggle["result"] | Deletion["result"]): boolean {
  return result.ok || (result.code !== "FAILED" && result.code !== "STALE");
}

/** Why the delete dialog stays open: the coupon may still be there to delete. Null when it closes. */
function dialogProblemOf({ result }: Deletion): "FAILED" | "NO_ANSWER" | null {
  if (result.ok) return null;
  return result.code === "FAILED" || result.code === "NO_ANSWER" ? result.code : null;
}

/*
  Turning a coupon on or off, and deleting it (build notes 20). One change at a
  time: it is sent, the list is read again from the server, and only then does
  the page say how it ended, so it never claims a change nobody confirmed. A
  delete asks first.
*/
export function useVendorCouponActions({
  list,
  clock,
  storeId,
  storeWaiting,
}: {
  list: VendorCouponList;
  clock: CouponClock;
  storeId: number;
  storeWaiting: boolean;
}) {
  const t = useTranslation("coupons.toast");
  const { showToast } = useToast();
  const requestFocus = useFocusRequest(focusCouponTarget);
  const { run, busy, outcome, clear } = useChangeThenRefresh<Toggle | Deletion>();
  // It stays after the dialog closes, so the dialog keeps its words while it goes.
  const [question, setQuestion] = useState<Coupon | null>(null);
  const [asked, setAsked] = useState(false);
  const target = { storeId, locale: clock.locale };

  // Next.js keeps a page that was left, and an open dialog must not come back with it.
  useLayoutEffect(() => () => setAsked(false), []);

  const deletion = outcome?.kind === "delete" ? outcome : null;
  const problem = deletion && dialogProblemOf(deletion);
  const open = asked && (!deletion || problem !== null);

  function sayToggled({ coupon, fromMenu, result }: Toggle) {
    if (!result.ok) {
      showToast(couponNotChangedMessage(coupon.code, result.code, t), null);
    } else if (result.data.is_active) {
      showToast(turnedOnMessage(result.data, clock, storeWaiting, t), null);
    } else {
      showToast(formatMessage(t.off, { code: isolate(coupon.code) }), null);
    }
    // A button that the new status took away leaves the focus nowhere.
    if (fromMenu || document.activeElement === document.body) {
      requestFocus({ kind: "coupon", id: coupon.id });
    }
  }

  function sayDeleted(ended: Deletion) {
    // Any other refusal is said in the dialog, which stays open.
    if (dialogProblemOf(ended)) return;
    const { coupon, neighbourId, result } = ended;
    const code = isolate(coupon.code);
    const stays = { kind: "coupon", id: coupon.id } as const;
    const gone = neighbourId
      ? ({ kind: "coupon", id: neighbourId } as const)
      : ({ kind: "heading" } as const);
    if (result.ok && result.data.outcome === "turned_off") {
      showToast(formatMessage(t.usedMeanwhile, { code }), null);
      requestFocus(stays);
    } else if (result.ok) {
      showToast(formatMessage(t.deleted, { code }), null);
      requestFocus(gone);
    } else if (result.code === "GONE") {
      showToast(t.alreadyDeleted, null);
      requestFocus(gone);
    } else {
      showToast(t.notWritable, null);
      requestFocus(stays);
    }
  }

  const settle = useEffectEvent((ended: Toggle | Deletion) => {
    if (!ended.result.ok && ended.result.code === "STALE") reloadStalePage(t.stale);
    else if (ended.kind === "toggle") sayToggled(ended);
    else sayDeleted(ended);
  });
  useEffect(() => {
    if (outcome) settle(outcome);
  }, [outcome]);

  function toggle(coupon: Coupon, fromMenu = false) {
    // A delete that went through left its question; the new change must not reopen it.
    setAsked(false);
    void run(async () => {
      const result = await setVendorCouponActive(coupon, !coupon.is_active, target);
      return {
        outcome: { kind: "toggle", coupon, fromMenu, result },
        refresh: readsAgain(result),
      };
    });
  }

  function askDelete(coupon: Coupon) {
    if (busy) return;
    clear();
    setQuestion(coupon);
    setAsked(true);
  }

  function closeDialog() {
    // The dialog also reports the close that the page itself asked for.
    if (busy || !open || !question) return;
    setAsked(false);
    requestFocus({ kind: "coupon", id: question.id });
  }

  function confirmDelete() {
    if (!question) return;
    const index = list.data.findIndex((item) => item.id === question.id);
    const neighbourId = (list.data[index + 1] ?? list.data[index - 1])?.id;
    void run(async () => {
      const result = await deleteVendorCoupon(question, target);
      return {
        outcome: { kind: "delete", coupon: question, neighbourId, result },
        refresh: readsAgain(result),
      };
    });
  }

  return {
    busy,
    toggle,
    toggleFromMenu: (coupon: Coupon) => toggle(coupon, true),
    askDelete,
    deletion: {
      coupon: question,
      open,
      busy,
      problem,
      close: closeDialog,
      confirm: confirmDelete,
    },
  };
}
