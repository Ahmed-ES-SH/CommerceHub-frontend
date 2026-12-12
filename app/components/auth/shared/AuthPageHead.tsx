import type { ReactNode } from "react";

type AuthPageHeadProps = {
  /** id for the <h1>, so the page's form can be labelled by it. */
  id: string;
  title: ReactNode;
  lede?: ReactNode;
};

// The auth page heading: the headline step and one Dusk Ink line under it
// (DESIGN.md, Hierarchy and Layout). Shared by login and register.
export default function AuthPageHead({ id, title, lede }: AuthPageHeadProps) {
  return (
    <div className="mb-9">
      <h1 id={id} className="text-headline max-w-[18ch]">
        {title}
      </h1>
      {lede && <p className="mt-3.5 max-w-[44ch] text-dusk-ink">{lede}</p>}
    </div>
  );
}
