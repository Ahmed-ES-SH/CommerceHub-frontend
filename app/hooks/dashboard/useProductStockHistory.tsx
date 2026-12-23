"use client";

import { useRef, useState } from "react";
import { readStockHistory } from "@/app/helpers/dashboard/productFormReads";
import type { VendorStockMovement } from "@/app/lib/dashboard/vendorTypes";
import type { Paginated } from "@/app/lib/global/catalogTypes";

type HistoryState = {
  /** The page on screen; null while none could be read. */
  list: Paginated<VendorStockMovement> | null;
  /** The page last asked for, so a failed read can be asked again. */
  page: number;
  busy: boolean;
  failed: boolean;
};

/*
  The stock history of a saved product, one page at a time (plan 07, D5). The
  first page comes with the form; the others are read when they are asked for.
*/
export default function useProductStockHistory(initial: Paginated<VendorStockMovement> | null) {
  const [state, setState] = useState<HistoryState>({
    list: initial,
    page: initial?.meta.current_page ?? 1,
    busy: false,
    failed: initial === null,
  });
  // Only the answer to the last question may fill the list.
  const asked = useRef(0);

  async function show(productId: string, page: number) {
    asked.current += 1;
    const question = asked.current;
    setState((current) => ({ ...current, page, busy: true, failed: false }));
    const read = await readStockHistory(productId, page).catch(() => ({ ok: false }) as const);
    if (question !== asked.current) return;
    setState((current) =>
      read.ok && read.movements
        ? {
            list: read.movements,
            page: read.movements.meta.current_page,
            busy: false,
            failed: false,
          }
        : { ...current, busy: false, failed: true },
    );
  }

  return { ...state, show };
}

export type ProductStockHistory = ReturnType<typeof useProductStockHistory>;
