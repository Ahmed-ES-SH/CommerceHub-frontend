import type { ReactNode } from "react";

type HomeSearchMessageProps = {
  title?: string;
  body: string;
  /** "alert" reads a failed search out at once. */
  role?: "alert";
  /** The ways on: words to try, "Try again", "Clear search". */
  children: ReactNode;
};

// The dashed box that stands in for the grid (DESIGN.md, Empty state).
export default function HomeSearchMessage({ title, body, role, children }: HomeSearchMessageProps) {
  return (
    <div role={role} className="rounded-[14px] border-2 border-dashed border-kerb-line p-9 max-sm:p-5">
      {title && <h3 className="mb-1.5 text-[1.25rem] font-bold">{title}</h3>}
      <p className="mb-4 text-dusk-ink">{body}</p>
      <div className="flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  );
}
