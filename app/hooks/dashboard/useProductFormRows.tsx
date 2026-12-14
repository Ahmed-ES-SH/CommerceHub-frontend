"use client";

import { useState } from "react";
import useFocusRequest from "@/app/hooks/global/useFocusRequest";

/*
  Which option rows are open on a phone, and where the focus goes. A field in
  a closed row can't take the focus, so its row opens in the same update.
*/
export default function useProductFormRows() {
  const [openKeys, setOpenKeys] = useState<ReadonlySet<string>>(new Set());
  const focus = useFocusRequest();

  function open(keys: string[]) {
    if (keys.every((key) => openKeys.has(key))) return;
    setOpenKeys((current) => new Set([...current, ...keys]));
  }

  function toggle(key: string) {
    setOpenKeys((current) => {
      const next = new Set(current);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  }

  return { isOpen: (key: string) => openKeys.has(key), open, toggle, focus };
}
