/*
  An order number in an address: "CH-" and 6 to 16 digits, as Laravel's
  orders table makes it. Anything else is an unknown order and is never put
  into a path.
*/
export const ORDER_NUMBER_PATTERN = /^CH-\d{6,16}$/;
