"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/app/lib/global/locales";

type Kind = "time" | "day" | "date" | "dateTime";
type Props = { iso: string; locale: Locale; kind: Kind; className?: string };

function subscribe(): () => void {
  return () => {};
}

export default function LocalTime({ iso, locale, kind, className }: Props) {
  const label = useSyncExternalStore(
    subscribe,
    () => format(iso, locale, kind),
    () => format(iso, locale, kind, "UTC"),
  );
  return <time dateTime={iso} dir="auto" className={`tnum ${className ?? ""}`}>{label}</time>;
}

function format(iso: string, locale: Locale, kind: Kind, timeZone?: string): string {
  const options: Intl.DateTimeFormatOptions = {
    numberingSystem: "latn",
    ...(timeZone ? { timeZone } : {}),
  };
  if (kind === "dateTime") {
    options.dateStyle = "medium";
    options.timeStyle = "short";
  } else if (kind === "time") {
    options.hour = "numeric";
    options.minute = "2-digit";
  } else if (kind === "day") {
    options.month = "short";
    options.day = "numeric";
  } else {
    options.dateStyle = "medium";
  }
  return new Intl.DateTimeFormat(locale, options).format(new Date(iso));
}
