"use client";

import { useEffect, useState } from "react";

/*
  Moves the focus after the next render, for a target that the same update
  adds, opens or unlocks. Takes ids in order of preference: the first one that
  exists and can take the focus gets it.
*/
export default function useFocusRequest() {
  const [request, setRequest] = useState<readonly string[]>([]);

  useEffect(() => {
    for (const id of request) {
      const target = document.getElementById(id);
      target?.focus();
      if (target && document.activeElement === target) return;
    }
  }, [request]);

  return setRequest as (ids: readonly string[]) => void;
}
