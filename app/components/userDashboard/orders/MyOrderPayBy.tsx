"use client";

import LocalTime from "@/app/components/global/LocalTime";
import type { Locale } from "@/app/lib/global/locales";

type MyOrderPayByProps = {
  /** The moment the items are held until, in UTC. */
  iso: string;
  locale: Locale;
};

export default function MyOrderPayBy({ iso, locale }: MyOrderPayByProps) {
  return <LocalTime iso={iso} locale={locale} kind="time" />;
}
