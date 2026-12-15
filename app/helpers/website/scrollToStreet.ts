import { motionSafeScroll } from "@/app/helpers/global/motionSafeScroll";

/** Brings the street into view after a search; does nothing when it already shows in full. */
export function scrollToStreet() {
  document.getElementById("street")?.scrollIntoView({ block: "nearest", behavior: motionSafeScroll() });
}
