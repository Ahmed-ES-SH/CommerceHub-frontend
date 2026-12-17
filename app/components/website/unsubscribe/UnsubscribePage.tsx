"use client";

import type { ReactNode } from "react";
import MoreStores from "@/app/components/website/shared/MoreStores";
import UnsubscribeAwning from "@/app/components/website/unsubscribe/UnsubscribeAwning";
import UnsubscribeChanges from "@/app/components/website/unsubscribe/UnsubscribeChanges";
import UnsubscribeDonePanel from "@/app/components/website/unsubscribe/UnsubscribeDonePanel";
import UnsubscribeInvalidPanel from "@/app/components/website/unsubscribe/UnsubscribeInvalidPanel";
import UnsubscribeProducts from "@/app/components/website/unsubscribe/UnsubscribeProducts";
import UnsubscribeQuestionPanel from "@/app/components/website/unsubscribe/UnsubscribeQuestionPanel";
import UnsubscribeShopWindow from "@/app/components/website/unsubscribe/UnsubscribeShopWindow";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useUnsubscribePage } from "@/app/hooks/website/useUnsubscribePage";
import { routes } from "@/app/lib/global/routes";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type {
  UnsubscribeLink,
  UnsubscribeStore,
} from "@/app/helpers/website/verifyUnsubscribeLink";

/** A store the page may name: an active one has its page, a suspended one only its name. */
type NamedStore = { name: string; store: StoreCard | null };

type UnsubscribePageProps = {
  locale: Locale;
  link: UnsubscribeLink;
  /** The first four products that can be bought, when the store still sells. */
  products: ProductCard[];
  /** The stores the invalid page fills its street rows with. */
  otherStores: StoreCard[];
  /** The closed shop for a suspended store, drawn on the server (build notes 15). */
  closedShop: ReactNode;
};

function namedStoreOf(
  link: UnsubscribeLink,
  state: UnsubscribeStore["state"] | null,
): NamedStore | null {
  if (
    !link.valid ||
    state === null ||
    state === "deleted" ||
    link.store.state === "deleted"
  )
    return null;
  return link.store.state === "active"
    ? { name: link.store.store.name, store: link.store.store }
    : { name: link.store.name, store: null };
}

type UnsubscribePanelInput = {
  view: ReturnType<typeof useUnsubscribePage>["view"];
  problem: ReturnType<typeof useUnsubscribePage>["problem"];
  locked: boolean;
  unsubscribe: () => void;
  email: string;
  named: NamedStore | null;
  storeHref: string | null;
  homeHref: string;
};

function unsubscribePanel(input: UnsubscribePanelInput): ReactNode {
  if (input.view === "invalid")
    return <UnsubscribeInvalidPanel homeHref={input.homeHref} />;
  if (input.view === "done" || !input.named) {
    return (
      <UnsubscribeDonePanel
        email={input.email}
        storeName={input.named?.name ?? null}
        storeHref={input.storeHref}
        homeHref={input.homeHref}
      />
    );
  }
  return (
    <UnsubscribeQuestionPanel
      email={input.email}
      storeName={input.named.name}
      problem={input.problem}
      locked={input.locked}
      keepHref={input.storeHref}
      onUnsubscribe={input.unsubscribe}
    />
  );
}

function unsubscribeMain(options: {
  openStore: StoreCard | null;
  closedShop: ReactNode;
  showClosedShop: boolean;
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
  if (options.showClosedShop) {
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
  answer that could say who is on the list reads the same, and an incomplete
  link names no store and no address.
*/
export default function UnsubscribePage({
  locale,
  link,
  products,
  otherStores,
  closedShop,
}: UnsubscribePageProps) {
  const t = useTranslation("unsubscribe");
  const page = useUnsubscribePage(link);
  const named = namedStoreOf(link, page.storeState);
  const email = link.valid ? link.email : "";
  const homeHref = routes.home(locale);
  const storeHref =
    page.storeState === "active" && named?.store
      ? routes.store(locale, named.store.slug)
      : null;
  const isInvalid = page.view === "invalid";
  const openStore =
    !isInvalid && page.storeState === "active" ? (named?.store ?? null) : null;
  const showClosedShop =
    !isInvalid && page.storeState === "suspended" && Boolean(closedShop);
  const panel = unsubscribePanel({
    view: page.view,
    problem: page.problem,
    locked: page.locked,
    unsubscribe: page.unsubscribe,
    email,
    named,
    storeHref,
    homeHref,
  });

  return (
    <main id="main" className="flex-1">
      <UnsubscribeAwning
        view={page.view}
        storeName={named?.name ?? null}
        headingRef={page.headingRef}
      />

      <div className="site-wrap flex flex-col gap-14 pt-6 pb-14 sm:pt-8">
        {unsubscribeMain({ openStore, closedShop, showClosedShop, locale, panel })}

        {openStore && named && <UnsubscribeChanges storeName={named.name} />}
        {openStore && (
          <UnsubscribeProducts
            products={products}
            store={openStore}
            locale={locale}
          />
        )}

        {isInvalid && (
          <MoreStores
            id="unsubscribe-more-stores"
            title={t.moreStores.title}
            visitLabel={t.moreStores.visit}
            stores={otherStores}
            locale={locale}
          />
        )}
      </div>
    </main>
  );
}
