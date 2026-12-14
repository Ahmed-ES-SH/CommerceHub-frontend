/*
  Copper Kettle's own store record: what the public store card does not hold.
  The name, the description, the logo and the colours come from the public
  catalogue, so the shopfront and the dashboard always agree. The status of
  the sample states belongs to the frame's helper, which every page reads.
*/

/** The day the store was approved (build notes 8: invented). */
export const copperKettleApprovedAt = "2026-11-09T09:00:00Z";

/**
  What the admin wrote when the store was turned down (build notes 04). The
  reason is free text the admin typed, so it is data and not a translation.
*/
export const copperKettleRejectionReason =
  "The description doesn't say what you sell. Please add a few words about your products.";

/** What the admin wrote when the store was suspended (build notes 04). */
export const copperKettleSuspensionReason = "Several orders were not shipped.";
