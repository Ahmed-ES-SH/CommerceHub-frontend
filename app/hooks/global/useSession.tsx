"use client";

import { useSyncExternalStore } from "react";
import {
  getServerSessionSnapshot,
  getSessionSnapshot,
  subscribeSession,
  type Session,
} from "@/app/lib/global/mockSession";

/*
  Current signed-in user for UI state (header account menu, demo banner).

  SWAP POINT (research R5): this is NOT access control. Replace with the real
  session check when the BFF auth endpoints land (L1).
*/
export function useSession(): Session {
  return useSyncExternalStore(subscribeSession, getSessionSnapshot, getServerSessionSnapshot);
}
