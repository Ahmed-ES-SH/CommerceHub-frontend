"use client";

import FreshVisit from "@/app/components/global/FreshVisit";
import CreateStoreForm from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreForm";
import CreateStoreHero from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreHero";
import CreateStoreNewForm from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreNewForm";
import type { RejectedStore } from "@/app/helpers/dashboard/savedStore";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { createStoreFaces, DEFAULT_STORE_COLOR } from "@/app/lib/dashboard/createStoreOptions";

/* What a rejected store's form starts from: the saved values, and the page's defaults where none is saved. */
function seedOf({ slug, saved }: RejectedStore) {
  return {
    name: saved.name,
    slug,
    description: saved.description,
    color: saved.color ?? DEFAULT_STORE_COLOR,
    face: saved.face ?? createStoreFaces[0].face,
  };
}

/* The page around the form: a new store, or a rejected one to fix (build notes 08). */
export default function CreateStoreScreen({ rejected }: { rejected: RejectedStore | null }) {
  const t = useTranslation("createStore");

  return (
    <main id="main" className="flex-1">
      <CreateStoreHero title={rejected ? t.hero.resendTitle : t.hero.title} />
      <div className="site-wrap flex flex-col gap-6 pt-section pb-section">
        <p className="m-0 text-[1.1rem]">{rejected ? t.hero.resendLede : t.hero.lede}</p>
        <FreshVisit>
          {rejected ? (
            <CreateStoreForm key={rejected.saved.id} seed={seedOf(rejected)} rejected={rejected} />
          ) : (
            <CreateStoreNewForm />
          )}
        </FreshVisit>
      </div>
    </main>
  );
}
