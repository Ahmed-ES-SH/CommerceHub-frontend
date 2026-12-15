import type { ReactNode } from "react";

/* One titled list of links in the footer; its children are <li> rows. */
export default function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[1rem] font-bold text-canvas-white">{title}</h2>
      <ul className="mt-2.5 list-none">{children}</ul>
    </div>
  );
}
