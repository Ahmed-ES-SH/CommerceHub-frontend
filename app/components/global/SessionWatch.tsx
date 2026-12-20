"use client";

import { useEffect } from "react";
import { skipLeaveWarning } from "@/app/helpers/global/skipLeaveWarning";
import { useSession } from "@/app/hooks/global/useSession";

/*
  Stands on every page that the server drew for one person. When that person
  signs out in another tab, or someone else signs in, the page loads again:
  the server then decides what this visitor may see, and nothing of the last
  person stays in the browser's memory. Unsaved changes go with them.
*/
export default function SessionWatch({ userId }: { userId: number }) {
  const session = useSession();
  const isSamePerson = session.status === "signedIn" && session.me.id === userId;
  const hasChanged = session.status !== "unknown" && !isSamePerson;

  useEffect(() => {
    if (!hasChanged) return;
    skipLeaveWarning();
    window.location.reload();
  }, [hasChanged]);

  return null;
}
