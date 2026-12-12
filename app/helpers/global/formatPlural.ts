import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import type { Locale } from "@/app/lib/global/locales";

/**
 * A plural entry in a translation file: an object keyed by CLDR plural
 * category. English needs "one" and "other"; Arabic needs all six
 * (check:translations enforces each locale's categories).
 */
export type PluralForms = { other: string } & Partial<Record<Intl.LDMLPluralRule, string>>;

// formatPlural(t.store.products, 3, "en") → "3 products"
export function formatPlural(
  forms: PluralForms,
  count: number,
  locale: Locale,
  values: Record<string, string | number> = {},
): string {
  const category = new Intl.PluralRules(locale).select(count);
  const template = forms[category] ?? forms.other;
  return formatMessage(template, { ...values, count: formatNumber(count, locale) });
}
