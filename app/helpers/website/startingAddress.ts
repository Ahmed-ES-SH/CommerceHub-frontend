import type { ShippingAddressInput } from "@/app/lib/website/shippingAddressSchema";

/*
  The starting values of the checkout address form: empty but for the
  shopper's name, because the address is theirs to type.
*/
export function startingAddress(recipientName: string): ShippingAddressInput {
  return {
    recipient_name: recipientName,
    line1: "",
    line2: "",
    city: "",
    postal_code: "",
    state: "",
    country: "",
    phone: "",
  };
}
