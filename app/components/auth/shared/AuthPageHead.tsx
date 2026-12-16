import type { ReactNode } from "react";

type AuthPageHeadProps = {
  /** id for the <h1>, so the page's form can be labelled by it. */
  id: string;
  title: ReactNode;
};

// The register page heading: the one display title, with the form close under
// it so the submit button stays on the first screen.
export default function AuthPageHead({ id, title }: AuthPageHeadProps) {
  return (
    <div className="mb-5">
      <h1 id={id} className="text-tool-title max-w-[18ch]">
        {title}
      </h1>
    </div>
  );
}
