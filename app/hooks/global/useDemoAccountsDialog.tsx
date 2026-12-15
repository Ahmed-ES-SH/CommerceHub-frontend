"use client";

import { useEffect, useState } from "react";
import { DEMO_ACCOUNTS_HASH } from "@/app/lib/global/routes";

const REQUEST_EVENT = "commercehub:demo-accounts";

/** Asks the login page on screen to show the demo accounts. Other pages don't listen. */
export function requestDemoAccounts() {
  window.dispatchEvent(new Event(REQUEST_EVENT));
}

/*
  Whether the demo accounts are open on the login page. The hash is read in an
  effect, because Next.js writes the address only after the new page rendered.
  A link followed on the login page itself mounts nothing and fires no
  hashchange (Next.js uses pushState), so it sends its own event.
*/
export function useDemoAccountsDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(REQUEST_EVENT, show);
    if (window.location.hash === DEMO_ACCOUNTS_HASH) show();
    return () => window.removeEventListener(REQUEST_EVENT, show);
  }, []);

  return [open, setOpen] as const;
}
