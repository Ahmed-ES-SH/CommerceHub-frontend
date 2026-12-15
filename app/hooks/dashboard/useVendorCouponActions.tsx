"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { turnedOnMessage, type CouponClock } from "@/app/helpers/dashboard/couponText";
import { focusCouponTarget } from "@/app/helpers/dashboard/couponsFocus";
import { deleteVendorCoupon } from "@/app/helpers/dashboard/deleteVendorCoupon";
import { setVendorCouponActive } from "@/app/helpers/dashboard/setVendorCouponActive";
import {
  applyCouponChanges,
  couponsHref,
  type CouponChanges,
} from "@/app/helpers/dashboard/vendorCouponsView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon, VendorCouponList } from "@/app/lib/dashboard/couponTypes";

/** `open` is apart from the rest, so the dialog keeps its words while it closes. */
type DialogState = { coupon: Coupon; open: boolean };

/*
  Turning a coupon on or off, and deleting it (build notes 20). The switch
  works at once and goes back when the server refuses; a delete asks first
  and changes the row only after the answer.
*/
export function useVendorCouponActions({
  list,
  clock,
  storeWaiting,
  scenario,
}: {
  list: VendorCouponList;
  clock: CouponClock;
  storeWaiting: boolean;
  scenario: string;
}) {
  const t = useTranslation("coupons.toast");
  const router = useRouter();
  const { showToast } = useToast();
  const requestFocus = useFocusRequest(focusCouponTarget);
  const [changes, setChanges] = useState<CouponChanges>({});
  const [switching, setSwitching] = useState<string[]>([]);
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteFailed, setDeleteFailed] = useState(false);
  const view = applyCouponChanges(list, changes);

  const change = (id: string, coupon: Coupon | null) =>
    setChanges((current) => ({ ...current, [id]: coupon }));

  async function toggle(coupon: Coupon) {
    if (switching.includes(coupon.id)) return;
    const isActive = !coupon.is_active;
    setSwitching((current) => [...current, coupon.id]);
    change(coupon.id, { ...coupon, is_active: isActive });

    const result = await setVendorCouponActive(coupon, isActive, scenario);
    setSwitching((current) => current.filter((id) => id !== coupon.id));
    change(coupon.id, result.ok ? result.data : coupon);

    const code = isolate(coupon.code);
    if (!result.ok) showToast(formatMessage(t.notChanged, { code }), null);
    else if (isActive) showToast(turnedOnMessage(result.data, clock, storeWaiting, t), null);
    else showToast(formatMessage(t.off, { code }), null);
  }

  function askDelete(coupon: Coupon) {
    // A late answer to the switch would bring a deleted row back.
    if (switching.includes(coupon.id)) return;
    setDeleteFailed(false);
    setDialog({ coupon, open: true });
  }

  function closeDialog() {
    if (deleting) return;
    setDialog((current) => current && { ...current, open: false });
  }

  /** The focus goes to the next row, or the one before; an emptied page gives way to the one before it. */
  function removeRow(coupon: Coupon) {
    const index = view.items.findIndex((item) => item.id === coupon.id);
    const neighbour = view.items[index + 1] ?? view.items[index - 1];
    change(coupon.id, null);
    requestFocus(neighbour ? { kind: "coupon", id: neighbour.id } : { kind: "heading" });
    const page = list.meta.current_page;
    if (!neighbour && page > 1) router.replace(couponsHref(clock.locale, page - 1, scenario));
  }

  async function confirmDelete() {
    if (!dialog) return;
    const { coupon } = dialog;
    setDeleting(true);
    setDeleteFailed(false);
    const result = await deleteVendorCoupon(coupon, scenario);
    setDeleting(false);

    if (!result.ok && result.code === "FAILED") {
      setDeleteFailed(true);
      return;
    }
    setDialog({ coupon, open: false });
    const code = isolate(coupon.code);
    if (!result.ok) {
      removeRow(coupon);
      showToast(t.alreadyDeleted, null);
    } else if (result.data.outcome === "turned_off") {
      change(coupon.id, result.data.coupon);
      requestFocus({ kind: "coupon", id: coupon.id });
      showToast(formatMessage(t.usedMeanwhile, { code }), null);
    } else {
      removeRow(coupon);
      showToast(formatMessage(t.deleted, { code }), null);
    }
  }

  return {
    view,
    isDeleted: (id: string) => changes[id] === null,
    switching,
    toggle,
    askDelete,
    deletion: { dialog, busy: deleting, failed: deleteFailed, close: closeDialog, confirm: confirmDelete },
  };
}
