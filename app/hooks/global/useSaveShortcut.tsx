"use client";

import { useEffect, type RefObject } from "react";

/*
  Ctrl/Cmd+S saves the form. The browser's own "Save page" is always stopped,
  and the form only submits when saving is allowed and no dialog is open.
*/
export default function useSaveShortcut(
  formRef: RefObject<HTMLFormElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
      if (event.key.toLowerCase() !== "s") return;
      event.preventDefault();
      if (event.repeat || !enabled) return;
      if (document.querySelector("dialog[open]")) return;
      formRef.current?.requestSubmit();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enabled, formRef]);
}
