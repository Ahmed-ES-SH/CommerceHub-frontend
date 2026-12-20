"use client";

import { useSyncExternalStore } from "react";
import {
  getServerSessionSnapshot,
  getSessionSnapshot,
  subscribeSession,
  type Session,
} from "@/app/lib/global/sessionStore";

/*
  The signed-in person for the interface (header account menu, demo strip).
  It is not access control: pages and server actions check on the server
  (app/helpers/global/currentUser.ts).
*/
export function useSession(): Session {
  return useSyncExternalStore(subscribeSession, getSessionSnapshot, getServerSessionSnapshot);
}
