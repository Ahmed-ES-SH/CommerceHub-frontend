"use client";

import type { ReactNode } from "react";
import UnsubscribeAwning from "@/app/components/website/unsubscribe/UnsubscribeAwning";
import UnsubscribeChanges from "@/app/components/website/unsubscribe/UnsubscribeChanges";
import UnsubscribeDonePanel from "@/app/components/website/unsubscribe/UnsubscribeDonePanel";
import UnsubscribeInvalidPanel from "@/app/components/website/unsubscribe/UnsubscribeInvalidPanel";
import UnsubscribeProducts from "@/app/components/website/unsubscribe/UnsubscribeProducts";
import UnsubscribeQuestionPanel from "@/app/components/website/unsubscribe/UnsubscribeQuestionPanel";
import UnsubscribeShopWindow from "@/app/components/website/unsubscribe/UnsubscribeShopWindow";
import UnsubscribeUncheckedPanel from "@/app/components/website/unsubscribe/UnsubscribeUncheckedPanel";
import {
  useUnsubscribePage,
  type ListedStore,
  type UnsubscribeView,
} from "@/app/hooks/website/useUnsubscribePage";
import { routes } from "@/app/lib/global/routes";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { UnsubscribeLink } from "@/app/lib/website/unsubscribe";

type UnsubscribePageProps = {
  locale: Locale;
  link: UnsubscribeLink;
  /** The first four products that can be bought, when the store still sells. */
  products: ProductCard[];
  /** The street rows the wrong-link page fills itself with, drawn on the server. */
  moreStores: ReactNode;
  /** The closed shop of a store that can't sell, drawn on the server (build notes 15). */
  closedShop: ReactNode;
};

function nameOf(store: ListedStore): string {
  return store.state === "open" ? store.store.name : store.name;
}

type PanelLinks = {
  homeHref: string;
  /** The store's page while it is open; null when the store is closed or gone. */
  storeHref: string | null;
};

function unsubscribePanel(
  view: UnsubscribeView,
  { homeHref, storeHref }: PanelLinks,
  unsubscribe: () => void,
): ReactNode {
  if (view.kind === "wrongLink") return <UnsubscribeInvalidPanel homeHref={homeHref} />;
  if (view.kind === "unchecked" || view.kind === "tooMany") {
    return <UnsubscribeUncheckedPanel answer={view} />;
  }
  if (view.kind === "done") {
    return (
      <UnsubscribeDonePanel
        email={view.email}
        storeName={view.store.state === "deleted" ? null : nameOf(view.store)}
        storeHref={storeHref}
        homeHref={homeHref}
      />
    );
  }
  return (
    <UnsubscribeQuestionPanel
      email={view.email}
      storeName={nameOf(view.store)}
      problem={view.problem}
      locked={view.sending}
      keepHref={storeHref}
      onUnsubscribe={unsubscribe}
    />
  );
}

function unsubscribeMain(options: {
  openStore: StoreCard | null;
  closedShop: ReactNode;
  locale: Locale;
  panel: ReactNode;
}): ReactNode {
  if (options.openStore) {
    return (
      <UnsubscribeShopWindow store={options.openStore} locale={options.locale}>
        {options.panel}
      </UnsubscribeShopWindow>
    );
  }
  if (options.closedShop) {
    return (
      <div className="flex flex-col gap-6">
        {options.closedShop}
        <div className="mx-auto w-full max-w-2xl">{options.panel}</div>
      </div>
    );
  }
  return (
    <div className="mx-auto w-full min-h-[50vh] flex items-center justify-center max-w-2xl">
      {options.panel}
    </div>
  );
}

/*
  Unsubscribe (build notes 21, W6): one public page behind a link that carries
  the store, the address and a signature. Opening it changes nothing. Every
  answer that could say who is on the list reads the same, and a link that is
  wrong or couldn't be checked names no store and no address.
*/
export default function UnsubscribePage({
  locale,
  link,
  products,
  moreStores,
  closedShop,
}: UnsubscribePageProps) {
  const { view, headingRef, unsubscribe } = useUnsubscribePage(link);
  const store = view.kind === "question" || view.kind === "done" ? view.store : null;
  const openStore = store?.state === "open" ? store.store : null;
  const panelLinks = {
    homeHref: routes.home(locale),
    storeHref: openStore ? routes.store(locale, openStore.slug) : null,
  };

  return (
    <main id="main" className="flex-1">
      <UnsubscribeAwning
        kind={view.kind}
        storeName={store && store.state !== "deleted" ? nameOf(store) : null}
        headingRef={headingRef}
      />

      <div className="site-wrap flex flex-col gap-12 pt-12 pb-section">
        {unsubscribeMain({
          openStore,
          closedShop: store?.state === "closed" ? closedShop : null,
          locale,
          panel: unsubscribePanel(view, panelLinks, unsubscribe),
        })}

        {openStore && (
          <>
            <UnsubscribeChanges storeName={openStore.name} />
            <UnsubscribeProducts products={products} store={openStore} locale={locale} />
          </>
        )}

        {view.kind === "wrongLink" && moreStores}
      </div>
    </main>
  );
}
