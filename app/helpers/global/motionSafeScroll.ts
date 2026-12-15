/** How a scripted scroll moves: smoothly, or at once for people who ask for less motion. */
export function motionSafeScroll(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}
