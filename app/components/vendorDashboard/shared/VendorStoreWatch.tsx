"use client";

import { useEffect, useEffectEvent } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/app/hooks/global/useSession";
import type { SessionStore } from "@/app/lib/global/me";

/** What the frame shows of the store. */
function shownParts({ id, name, status, status_reason, rejection_reason }: SessionStore): string {
  return JSON.stringify([id, name, status, status_reason, rejection_reason]);
}

/*
  The frame draws the store on the server and keeps it while the seller moves
  between pages. When the session hears that the store's name or status is
  something else (a save here or in another tab), the page is drawn again. A
  store that is gone is left to the next action, which the server refuses.
*/
export default function VendorStoreWatch({ store }: { store: SessionStore }) {
  const router = useRouter();
  const session = useSession();
  const heard = session.status === "signedIn" && session.me.store ? shownParts(session.me.store) : null;
  // Only news from the session loads the page again, so a session that lags behind can't loop.
  const drawAgainIfOld = useEffectEvent(() => {
    if (heard && heard !== shownParts(store)) router.refresh();
  });

  useEffect(() => drawAgainIfOld(), [heard]);

  return null;
}
