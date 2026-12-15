import { hidesPeople, subscribersOfScenario } from "@/app/helpers/dashboard/subscriberSamples";
import { vendorPage, vendorStoreCard } from "@/app/helpers/dashboard/vendorIndex";
import { scenarioFails } from "@/app/helpers/dashboard/vendorScenarioGate";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { VendorSubscriberList } from "@/app/lib/dashboard/subscriberTypes";
import { storePages } from "@/app/lib/global/mockData/storePages";
import { storeSectionPropsSchemas } from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  The people who are subscribed now (build notes 21): one page of the list,
  the newest sign-ups and the Newsletter section of the published page.

  SWAP POINT: GET /vendor/newsletter-subscribers?page= for the list, and the
  published sections of GET /vendor/page for the Newsletter section. The
  newest sign-ups are the first rows of page 1, so a later page needs them
  from the API as well.

  Review states: "?mock=failed", "?mock=loading", "?mock=empty" (no
  subscribers), "?mock=empty-no-section" (and no Newsletter section),
  "?mock=no-section" (subscribers, but the section was removed), "?mock=one"
  (one subscriber), "?mock=real-people" (two visitors of the demo, with their
  emails masked), and the store's own "?mock=pending", "new", "rejected" and
  "suspended". The file's own state is in exportVendorSubscribers.ts.
*/

export type VendorSubscribersResult = { ok: true; list: VendorSubscriberList } | { ok: false };

const NEWEST_COUNT = 2;
const NO_SECTION_SCENARIOS = ["no-section", "empty-no-section"];

function publishedNewsletter(slug: string, scenario: string): VendorSubscriberList["newsletter"] {
  // A store that was never approved has not published a page (getLandingPage.ts).
  const { status } = vendorState(scenario);
  const neverPublished = status === "pending" || status === "rejected";
  if (neverPublished || NO_SECTION_SCENARIOS.includes(scenario)) return null;
  const section = storePages[slug]?.sections.find(({ type }) => type === "newsletter_cta");
  const props = storeSectionPropsSchemas.newsletter_cta.safeParse(section?.props);
  return section && props.success ? { id: section.id, props: props.data } : null;
}

export async function getVendorSubscribers(
  page: number,
  scenario: string,
): Promise<VendorSubscribersResult> {
  if (await scenarioFails(scenario)) return { ok: false };
  try {
    const subscribers = subscribersOfScenario(scenario);
    const store = vendorStoreCard();
    return {
      ok: true,
      list: {
        ...vendorPage(subscribers, page),
        store,
        newest: subscribers.slice(0, NEWEST_COUNT),
        hides_people: hidesPeople(scenario),
        newsletter: publishedNewsletter(store.slug, scenario),
      },
    };
  } catch (error) {
    console.error(error);
    return { ok: false };
  }
}
