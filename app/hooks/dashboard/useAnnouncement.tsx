"use client";

import { useState } from "react";

export type Announcement = { key: number; text: string };

/*
  The last change a screen reader must hear. The number makes the same
  sentence twice in a row a new message, so it is said twice.
*/
export function useAnnouncement() {
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);

  return {
    announcement,
    announce: (text: string) =>
      setAnnouncement((current) => ({ key: (current?.key ?? 0) + 1, text })),
  };
}
