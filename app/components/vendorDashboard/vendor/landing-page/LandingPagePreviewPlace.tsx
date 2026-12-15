import type { LucideIcon } from "lucide-react";

/* The dashed place in the preview of a section that has nothing to draw yet, or no more. */
export default function LandingPagePreviewPlace({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <div className="site-wrap pt-28 first:pt-16 max-sm:pt-21 max-sm:first:pt-12">
      <div className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-kerb-line bg-canvas-white p-6 text-center">
        <Icon className="size-6 text-dusk-ink" aria-hidden="true" focusable="false" />
        <p className="m-0 text-[0.95rem] text-dusk-ink">
          <bdi>{text}</bdi>
        </p>
      </div>
    </div>
  );
}
