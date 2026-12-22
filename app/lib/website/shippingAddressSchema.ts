import { z } from "zod";
import { formatMessage } from "@/app/helpers/global/formatMessage";

/** The longest values Laravel takes (StartCheckoutRequest.php), in characters. */
export const SHIPPING_ADDRESS_MAX_LENGTHS = {
  recipient_name: 120,
  line1: 255,
  line2: 255,
  city: 120,
  state: 120,
  postal_code: 20,
  phone: 30,
} as const;

export type ShippingAddressMessages = {
  recipientNameRequired: string;
  addressRequired: string;
  cityRequired: string;
  postalCodeRequired: string;
  countryRequired: string;
  countryInvalid: string;
  /** With {count}, the most characters that fit. */
  tooLong: string;
};

/** What is typed becomes what is sent: trimmed, and without the optional fields that are empty. */
export function createShippingAddressSchema(messages: ShippingAddressMessages) {
  function text(field: keyof typeof SHIPPING_ADDRESS_MAX_LENGTHS) {
    const max = SHIPPING_ADDRESS_MAX_LENGTHS[field];
    return z.string().trim().max(max, { error: formatMessage(messages.tooLong, { count: max }) });
  }
  function optionalText(field: "line2" | "state" | "phone") {
    return text(field).transform((value) => value || undefined);
  }

  return z.object({
    recipient_name: text("recipient_name").min(1, { error: messages.recipientNameRequired }),
    line1: text("line1").min(1, { error: messages.addressRequired }),
    line2: optionalText("line2"),
    city: text("city").min(1, { error: messages.cityRequired }),
    postal_code: text("postal_code").min(1, { error: messages.postalCodeRequired }),
    state: optionalText("state"),
    country: z
      .string()
      .min(1, { error: messages.countryRequired })
      .regex(/^[A-Za-z]{2}$/, { error: messages.countryInvalid })
      .toUpperCase(),
    phone: optionalText("phone"),
  });
}

type ShippingAddressSchema = ReturnType<typeof createShippingAddressSchema>;

/** The address as the form holds it. */
export type ShippingAddressInput = z.input<ShippingAddressSchema>;

/** The address as it is sent. */
export type ShippingAddress = z.output<ShippingAddressSchema>;

export type ShippingAddressField = keyof ShippingAddressInput;

/** In the order of the form, so the first refused one can take the focus. */
export const SHIPPING_ADDRESS_FIELDS: readonly ShippingAddressField[] = [
  "recipient_name",
  "line1",
  "line2",
  "city",
  "postal_code",
  "state",
  "country",
  "phone",
];
