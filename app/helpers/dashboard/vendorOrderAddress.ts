import { countryName } from "@/app/helpers/global/countryName";
import type { Locale } from "@/app/lib/global/locales";
import type { ShippingAddress } from "@/app/lib/global/orderTypes";

/* The shipping address as display lines, shared by the order page and its packing slip. */
export function addressLines(address: ShippingAddress, locale: Locale): string[] {
  const place = [address.city, address.state, address.postal_code].filter(Boolean).join(" ");
  return [address.recipient_name, address.line1, address.line2, place, countryName(address.country, locale)].filter(
    (line): line is string => Boolean(line),
  );
}
