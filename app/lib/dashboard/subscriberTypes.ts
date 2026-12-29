import type { Paginated } from "@/app/lib/global/catalogTypes";
import type { NewsletterCtaSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

/** A person who is subscribed now (data-model.md, "Subscriber"). */
export type Subscriber = {
  id: string;
  /** Masked for a real person when a demo account asks (DECISIONS.md). */
  email: string;
  subscribed_at: string;
};

export type VendorSubscriberList = Paginated<Subscriber> & {
  /** Everyone on the list, whatever the search. */
  total: number;
  /** The newest sign-up, whatever the search; null when nobody is subscribed. */
  latest_at: string | null;
  /** True when the list masks the emails of real people. */
  hides_people: boolean;
};

/** The Newsletter section of the published page. */
export type PublishedNewsletter = { id: string; props: NewsletterCtaSectionProps };
