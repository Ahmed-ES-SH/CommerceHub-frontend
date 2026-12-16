/*
  What the plinths share (DESIGN.md, The Street), in plinth order: in the shop
  window, in its preview on Store theme and in a store's featured products.
*/

/** How far each plinth in a window stands below the tallest one. */
export const plinthStepDown = ["mt-2.5", "mt-0", "mt-3"];

/** The tilt of each price tag; it mirrors in Arabic. */
export const plinthTagTilt = [
  "-rotate-2 rtl:rotate-2",
  "rotate-[1.5deg] rtl:-rotate-[1.5deg]",
  "-rotate-1 rtl:rotate-1",
  "rotate-1 rtl:-rotate-1",
];
