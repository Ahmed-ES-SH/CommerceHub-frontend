"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { turnedOnMessage, type CouponClock } from "@/app/helpers/dashboard/couponText";
import { focusCouponTarget } from "@/app/helpers/dashboard/couponsFocus";
import { deleteVendorCoupon } from "@/app/helpers/dashboard/deleteVendorCoupon";
import { setVendorCouponActive } from "@/app/helpers/dashboard/setVendorCouponActive";
import {
  applyCouponChanges,
  couponsHref,
  type CouponChanges,
  type CouponFilters,
} from "@/app/helpers/dashboard/vendorCouponsView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon, VendorCouponList } from "@/app/lib/dashboard/couponTypes";

/** `open` is apart from the rest, so the dialog keeps its words while it closes. */
type DialogState = { coupon: Coupon; open: boolean };

type PageState = {
  key: string;
  changes: CouponChanges;
  switching: string[];
  dialog: DialogState | null;
  deleting: boolean;
  deleteFailed: boolean;
};

function emptyState(key: string): PageState {
  return { key, changes: {}, switching: [], dialog: null, deleting: false, deleteFailed: false };
}

/*
  Turning a coupon on or off, and deleting it (build notes 20). The switch
  works at once and goes back when the server refuses; a delete asks first
  and changes the row only after the answer. A new filter, search, sort or
  page clears the row changes.
*/
export function useVendorCouponActions({
  list,
  clock,
  filters,
  storeWaiting,
  scenario,
}: {
  list: VendorCouponList;
  clock: CouponClock;
  filters: CouponFilters;
  storeWaiting: boolean;
  scenario: string;
}) {
  const t = useTranslation("coupons.toast");
  const router = useRouter();
  const { showToast } = useToast();
  const requestFocus = useFocusRequest(focusCouponTarget);
  const dialogOpen = useRef(false);
  const addressKey = `${filters.status ?? "all"}|${filters.q ?? ""}|${filters.sort ?? ""}|${list.meta.current_page}|${scenario}`;
  const [stored, setStored] = useState<PageState>(() => emptyState(addressKey));
  const page = stored.key === addressKey ? stored : emptyState(addressKey);
  if (page !== stored) setStored(page);

  const { changes, switching, dialog, deleting, deleteFailed } = page;
  const view = applyCouponChanges(list, changes);

  const change = (id: string, coupon: Coupon | null) =>
    setStored((current) => ({ ...current, changes: { ...current.changes, [id]: coupon } }));

  async function toggle(coupon: Coupon) {
    if (switching.includes(coupon.id) || deleting) return;
    const isActive = !coupon.is_active;
    setStored((current) => ({ ...current, switching: [...current.switching, coupon.id] }));
    change(coupon.id, { ...coupon, is_active: isActive });

    const result = await setVendorCouponActive(coupon, isActive, scenario);
    setStored((current) => ({
      ...current,
      switching: current.switching.filter((id) => id !== coupon.id),
    }));
    change(coupon.id, result.ok ? result.data : coupon);

    const code = isolate(coupon.code);
    if (!result.ok) showToast(formatMessage(t.notChanged, { code }), null);
    else if (isActive) showToast(turnedOnMessage(result.data, clock, storeWaiting, t), null);
    else showToast(formatMessage(t.off, { code }), null);
  }

  async function toggleFromMenu(coupon: Coupon) {
    await toggle(coupon);
    requestFocus({ kind: "coupon", id: coupon.id });
  }

  function askDelete(coupon: Coupon) {
    // A late answer to the switch would bring a deleted row back.
    if (switching.includes(coupon.id) || deleting) return;
    dialogOpen.current = true;
    setStored((current) => ({ ...current, dialog: { coupon, open: true }, deleteFailed: false }));
  }

  function closeDialog() {
    if (deleting || !dialogOpen.current || !dialog?.open) return;
    const id = dialog.coupon.id;
    dialogOpen.current = false;
    setStored((current) => ({
      ...current,
      dialog: current.dialog ? { ...current.dialog, open: false } : null,
    }));
    requestFocus({ kind: "coupon", id });
  }

  /** The focus goes to the next row, or the one before; an emptied page gives way to the one before it. */
  function removeRow(coupon: Coupon) {
    const index = view.items.findIndex((item) => item.id === coupon.id);
    const neighbour = view.items[index + 1] ?? view.items[index - 1];
    change(coupon.id, null);
    requestFocus(neighbour ? { kind: "coupon", id: neighbour.id } : { kind: "heading" });
    const pageNumber = list.meta.current_page;
    if (!neighbour && pageNumber > 1) {
      router.replace(couponsHref(clock.locale, { ...filters, page: pageNumber - 1 }, scenario));
    }
  }

  async function confirmDelete() {
    if (!dialog || deleting) return;
    const { coupon } = dialog;
    setStored((current) => ({ ...current, deleting: true, deleteFailed: false }));
    const result = await deleteVendorCoupon(coupon, scenario);
    setStored((current) => ({ ...current, deleting: false }));

    if (!result.ok && result.code === "FAILED") {
      setStored((current) => ({ ...current, deleteFailed: true }));
      return;
    }
    dialogOpen.current = false;
    setStored((current) => ({
      ...current,
      dialog: current.dialog ? { ...current.dialog, open: false } : null,
    }));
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
    toggleFromMenu,
    askDelete,
    deletion: { dialog, busy: deleting, failed: deleteFailed, close: closeDialog, confirm: confirmDelete },
  };
}
