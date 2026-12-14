"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import FreshVisit from "@/app/components/global/FreshVisit";
import CreateStoreForm from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreForm";
import CreateStoreHero from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreHero";
import CreateStoreLoading from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreLoading";
import CreateStoreTopBar from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreTopBar";
import type { CreateStorePageData } from "@/app/helpers/dashboard/createStorePageData";
import { suggestStoreSlug } from "@/app/helpers/dashboard/storeSlug";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useSession } from "@/app/hooks/global/useSession";
import { useStoreDraft } from "@/app/hooks/global/useStoreDraft";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreMode, CreateStoreSeed } from "@/app/hooks/dashboard/useCreateStoreForm";
import { createStoreFaces, DEFAULT_STORE_COLOR } from "@/app/lib/dashboard/createStoreOptions";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreDraft } from "@/app/lib/global/storeDraftStore";
import type { Session } from "@/app/lib/global/mockSession";
import { routes } from "@/app/lib/global/routes";

/*
  The states the address can ask for (research R6): a seller without a
  store, a seller whose store was rejected, a send that fails, an address
  that is taken and a seller who sent too often.
*/
const FORCED_MODES: Record<string, CreateStoreMode | undefined> = {
  create: "create",
  sendFailed: "create",
  slugTaken: "create",
  rejected: "rejected",
  tooMany: "rejected",
};

const EMPTY_SEED: CreateStoreSeed = {
  name: "",
  slug: "",
  description: "",
  color: DEFAULT_STORE_COLOR,
  face: createStoreFaces[0].face,
};

type ScreenState =
  | { kind: "loading" }
  | { kind: "redirect"; href: string }
  | { kind: "form"; mode: CreateStoreMode };

/*
  Who sees this page (build notes 08): a seller without a store opens it, a
  seller whose store waits for review or is open goes to the overview, and a
  visitor who is not signed in goes to sign in and comes back. These are the
  page's own rules, not access control (research R5).
*/
function screenState(session: Session, scenario: string, locale: Locale): ScreenState {
  const forced = FORCED_MODES[scenario];
  if (forced) return { kind: "form", mode: forced };
  if (session.status === "unknown") return { kind: "loading" };
  if (session.status === "signedOut") {
    return {
      kind: "redirect",
      href: routes.login(locale, routes.vendor.createStore(locale)),
    };
  }
  const store = session.me.store;
  if (store && store.status !== "rejected") {
    return { kind: "redirect", href: routes.vendor.overview(locale) };
  }
  return { kind: "form", mode: store ? "rejected" : "create" };
}

/*
  What the form starts from: the rejected store with its saved values, or
  the draft the registration left behind.
*/
function seedFor(
  mode: CreateStoreMode,
  draft: StoreDraft | null,
  pageData: CreateStorePageData,
): CreateStoreSeed {
  if (mode === "rejected") {
    return {
      name: pageData.rejected.name,
      slug: pageData.rejected.slug,
      description: pageData.rejected.description,
      color: pageData.rejected.color,
      face: pageData.rejected.face,
    };
  }
  if (!draft) return EMPTY_SEED;
  return {
    name: draft.name,
    slug: suggestStoreSlug(draft.name),
    description: "",
    color: draft.color,
    face: draft.face,
  };
}

export default function CreateStoreScreen({
  locale,
  pageData,
}: {
  locale: Locale;
  pageData: CreateStorePageData;
}) {
  const session = useSession();
  const scenario = useMockScenario();
  const draft = useStoreDraft();
  const router = useRouter();
  const t = useTranslation("createStore");
  const state = screenState(session, scenario, locale);
  const redirectHref = state.kind === "redirect" ? state.href : null;

  useEffect(() => {
    if (!redirectHref) return;
    router.replace(redirectHref);
  }, [redirectHref, router]);

  const mode: CreateStoreMode = state.kind === "form" ? state.mode : "create";
  const seed: CreateStoreSeed = seedFor(mode, draft, pageData);
  // The draft of the registration arrives with the browser, so the form
  // starts again with it once it is there.
  const formKey = getFormKey(mode, draft);
  const reason = locale === "ar" ? pageData.rejected.reason.ar : pageData.rejected.reason.en;

  return (
    <>
      <CreateStoreTopBar locale={locale} />
      <main id="main" className="pb-24">
        <CreateStoreHero
          title={mode === "rejected" ? t.hero.resendTitle : t.hero.title}
          lede={mode === "rejected" ? t.hero.resendLede : t.hero.lede}
          fronts={pageData.fronts}
        />
        <div className="site-wrap flex flex-col gap-6 pt-8">
          {state.kind === "loading" && <CreateStoreLoading />}
          {state.kind === "form" && (
            <FreshVisit>
              <CreateStoreForm
                key={formKey}
                mode={state.mode}
                seed={seed}
                scenario={scenario}
                limitReached={scenario === "tooMany"}
                rejectionReason={reason}
                retryAt={pageData.retryAt}
              />
            </FreshVisit>
          )}
        </div>
      </main>
    </>
  );
}

function getFormKey(mode: CreateStoreMode, draft: StoreDraft | null): string {
  if (mode === "rejected") return "rejected";
  if (!draft) return "draft-empty";
  return `draft-${draft.name}-${draft.color}-${draft.face}`;
}
