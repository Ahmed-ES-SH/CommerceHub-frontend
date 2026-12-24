import type { AdminOrderCustomer, ShippingAddress } from "@/app/lib/global/orderTypes";

export type MockCustomer = Omit<AdminOrderCustomer, "is_hidden">;

export type MockCustomerProfile = {
  customer: MockCustomer;
  address: ShippingAddress;
};

type OptionalAddressPart = "line2" | "state" | "phone";

function profile(
  id: string,
  name: string,
  email: string,
  address: Omit<ShippingAddress, "recipient_name" | OptionalAddressPart> &
    Partial<Pick<ShippingAddress, OptionalAddressPart>>,
): MockCustomerProfile {
  return {
    customer: { id, name, email },
    address: { recipient_name: name, line2: null, state: null, phone: null, ...address },
  };
}

export const orderCustomers = {
  mona: profile("cust-1", "Mona Hassan", "mona.hassan@example.com", {
    line1: "12 Harbour Street",
    line2: "Apt 4",
    city: "Alexandria",
    postal_code: "21500",
    country: "EG",
  }),
  omar: profile("cust-2", "Omar Khaled", "omar.khaled@example.com", {
    line1: "45 Nile Corniche",
    city: "Cairo",
    postal_code: "11511",
    country: "EG",
  }),
  rami: profile("cust-3", "Rami Aziz", "rami.aziz@example.com", {
    line1: "8 Cedar Lane",
    city: "Amman",
    postal_code: "11183",
    country: "JO",
  }),
  lina: profile("cust-4", "Lina Farouk", "lina.farouk@example.com", {
    line1: "19 Al Olaya Road",
    line2: "Suite 3",
    city: "Riyadh",
    postal_code: "12211",
    country: "SA",
  }),
  adam: profile("cust-5", "Adam Reed", "adam.reed@example.com", {
    line1: "18 Orchard Road",
    city: "Leeds",
    postal_code: "LS6 2AB",
    country: "GB",
  }),
  julia: profile("cust-6", "Julia Stone", "julia.stone@example.com", {
    line1: "214 Maple Avenue",
    city: "Austin",
    state: "TX",
    postal_code: "78701",
    country: "US",
  }),
  sam: profile("cust-7", "Sam Carter", "sam.carter@example.com", {
    line1: "72 Queen Street",
    city: "Bristol",
    postal_code: "BS1 4QU",
    country: "GB",
  }),
  theo: profile("cust-8", "Theo Grant", "theo.grant@example.com", {
    line1: "31 Linden Strasse",
    city: "Berlin",
    postal_code: "10115",
    country: "DE",
  }),
  eva: profile("cust-9", "Eva Lind", "eva.lind@example.com", {
    line1: "14 Birger Jarlsgatan",
    city: "Stockholm",
    postal_code: "11434",
    country: "SE",
  }),
  nour: profile("cust-10", "Nour Adel", "nour.adel@example.com", {
    line1: "5 Sultan Hussein Street",
    city: "Alexandria",
    postal_code: "21519",
    country: "EG",
  }),
  youssef: profile("cust-11", "Youssef Adly", "youssef.adly@example.com", {
    line1: "27 Zamalek Island",
    city: "Cairo",
    postal_code: "11211",
    country: "EG",
  }),
  grace: profile("cust-12", "Grace Miller", "grace.miller@example.com", {
    line1: "90 Elm Park",
    city: "Portland",
    state: "OR",
    postal_code: "97205",
    country: "US",
  }),
  huda: profile("cust-13", "Huda Samir", "huda.samir@example.com", {
    line1: "16 Marina Walk",
    city: "Dubai",
    postal_code: "00000",
    country: "AE",
  }),
  peter: profile("cust-14", "Peter Novak", "peter.novak@example.com", {
    line1: "11 Vinohradska",
    city: "Prague",
    postal_code: "12000",
    country: "CZ",
  }),
  salma: profile("cust-15", "Salma Reda", "salma.reda@example.com", {
    line1: "3 Stanley Bay",
    city: "Alexandria",
    postal_code: "21523",
    country: "EG",
  }),
} as const;
