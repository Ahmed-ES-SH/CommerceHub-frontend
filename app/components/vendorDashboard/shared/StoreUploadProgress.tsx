/*
  The bar over an image while it is being saved. The upload doesn't report how
  far it is, so the bar only says that it is under way.
*/
export default function StoreUploadProgress({ label }: { label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      className="absolute inset-x-3 bottom-3 h-2 overflow-hidden rounded-full bg-canvas-white/70"
    >
      <div className="h-full w-1/2 rounded-full bg-night-ink motion-safe:animate-pulse" />
    </div>
  );
}
