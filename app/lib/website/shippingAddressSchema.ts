import { z } from "zod";

export type ShippingAddressMessages = {
  recipientNameRequired: string;
  addressRequired: string;
  cityRequired: string;
  postalCodeRequired: string;
  countryRequired: string;
  countryInvalid: string;
};

export function createShippingAddressSchema(messages: ShippingAddressMessages) {
  return z.object({
    recipient_name: z.string().trim().min(1, { error: messages.recipientNameRequired }),
    line1: z.string().trim().min(1, { error: messages.addressRequired }),
    line2: z.string(),
    city: z.string().trim().min(1, { error: messages.cityRequired }),
    postal_code: z.string().trim().min(1, { error: messages.postalCodeRequired }),
    state: z.string(),
    country: z.string().min(1, { error: messages.countryRequired }).regex(/^[A-Za-z]{2}$/, {
      error: messages.countryInvalid,
    }),
    phone: z.string(),
  });
}

export type ShippingAddress = z.infer<ReturnType<typeof createShippingAddressSchema>>;
