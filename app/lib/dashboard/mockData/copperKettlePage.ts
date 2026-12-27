import type { VendorSubscriberList } from "@/app/lib/dashboard/subscriberTypes";

/*
  The little of Copper Kettle's landing page that the seller's Overview and
  Subscribers pages still show. Sample data until those pages are connected.
*/
export const copperKettlePage: {
  published_at: string | null;
  newsletter: NonNullable<VendorSubscriberList["newsletter"]>;
} = {
  published_at: "2026-12-02T09:00:00Z",
  newsletter: {
    id: "ck-news",
    props: {
      heading: "Hear about the next firing",
      body: "One email when a new batch comes out of the kiln. Seconds go to the list first.",
      button_label: "Sign me up",
    },
  },
};
