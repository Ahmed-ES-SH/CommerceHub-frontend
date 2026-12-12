"use client";
import { useParams } from "next/navigation";
import type { Locale } from "@/app/lib/global/locales";

export type LocaleType = Locale;

export type ParamsLocaleType = Promise<{ locale: LocaleType }>;

export function useLocale() {
  const params = useParams();
  const locale = params.locale ?? "en";
  return locale as LocaleType;
}
