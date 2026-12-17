import type { Paginated, StoreCard } from "@/app/lib/global/catalogTypes";
import type { NewsletterCtaSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

/** A person who is subscribed now (data-model.md, "Subscriber"). */
export type Subscriber = {
  id: string;
  /** Masked for a real person when a demo account asks (DECISIONS.md). */
  email: string;
  subscribed_at: string;
};

/** One row of the CSV file. The names are the file's column names, in both languages. */
export type SubscriberFileRow = {
  email: string;
  subscribed_at: string;
  unsubscribe_url: string;
};

export type VendorSubscriberList = Paginated<Subscriber> & {
  store: StoreCard;
  /** Everyone on the list, whatever the search. */
  total: number;
  /** The newest sign-up, whatever the search; null when nobody is subscribed. */
  latest_at: string | null;
  /** True when the list masks the emails of real people. */
  hides_people: boolean;
  /** The Newsletter section of the published page, or null without one. */
  newsletter: { id: string; props: NewsletterCtaSectionProps } | null;
};
