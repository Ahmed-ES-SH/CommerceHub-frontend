import type { ShippingAddressInput } from "@/app/lib/website/shippingAddressSchema";

/*
  The starting values of the checkout address form.

  A shopper's own form starts empty, with only their name: the address is
  theirs to type. The review states start from the address the design
  shows (build notes 3), and the missing-fields state empties the street
  and the city so their errors show.

  SWAP POINT: replace this sample with the shopper's saved address from
  GET /me/address.
*/

const DESIGN_ADDRESS: ShippingAddressInput = {
  recipient_name: "Mona Hassan",
  line1: "12 Harbour Street",
  line2: "Apt 4",
  city: "Alexandria",
  postal_code: "21500",
  state: "Alexandria",
  country: "EG",
  phone: "",
};

const EMPTY_ADDRESS: ShippingAddressInput = {
  recipient_name: "",
  line1: "",
  line2: "",
  city: "",
  postal_code: "",
  state: "",
  country: "",
  phone: "",
};

/** The form's starting values for a scenario and the shopper who is signed in. */
export function addressDefaultsFor(scenario: string, recipientName: string): ShippingAddressInput {
  if (scenario === "filled") return { ...DESIGN_ADDRESS };
  if (scenario === "missing") return { ...DESIGN_ADDRESS, line1: "", city: "" };
  return { ...EMPTY_ADDRESS, recipient_name: recipientName };
}
