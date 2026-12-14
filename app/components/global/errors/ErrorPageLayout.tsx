import type { ReactNode } from "react";

type ErrorPageLayoutProps = {
  /** The headline in the awning. */
  heading: string;
  /** The line under the headline; it may carry a store name. */
  body: ReactNode;
  /** The awning's right column: the search field and the pills. */
  actions: ReactNode;
  /** The street: the fronts and the empty space. */
  street: ReactNode;
  /** "Featured this week", or nothing when the products didn't load. */
  featured?: ReactNode;
  /** The dark panel with the order and the cart. */
  lookingFor: ReactNode;
};

/*
  The page both the not-found and the error page stand on (DESIGN.md, The
  Awning and The Street): the awning with the headline, the search field
  and the pills, then the street, the featured products and the dark panel.
*/
export default function ErrorPageLayout({
  heading,
  body,
  actions,
  street,
  featured,
  lookingFor,
}: ErrorPageLayoutProps) {
  return (
    <main id="main" className="flex-1">
      <section className="awning focus-on-dark z-2 pt-[42px] pb-[38px]">
        <div className="site-wrap grid grid-cols-[minmax(0,1fr)_minmax(0,470px)] items-center gap-x-14 gap-y-7 max-lg:grid-cols-1">
          <div className="flex flex-col gap-3">
            <h1 className="text-display">{heading}</h1>
            <p className="max-w-[54ch] text-[1.06rem] text-awning-mist">{body}</p>
          </div>
          <div className="flex flex-col items-start gap-3">{actions}</div>
        </div>
      </section>
      <div className="site-wrap flex flex-col gap-14 pt-12 pb-14">
        {street}
        {featured}
        {lookingFor}
      </div>
    </main>
  );
}
