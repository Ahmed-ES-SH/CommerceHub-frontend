"use client";

import { useState } from "react";
import CreateStoreForm from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreForm";
import { followedStoreSlug } from "@/app/helpers/dashboard/storeSlug";
import { useStoreDraft } from "@/app/hooks/global/useStoreDraft";
import { createStoreFaces, DEFAULT_STORE_COLOR } from "@/app/lib/dashboard/createStoreOptions";
import type { StoreDraft } from "@/app/lib/global/storeDraftStore";

/* The form of a new store: empty, or with what the registration left behind. */
function seedOf(draft: StoreDraft | null) {
  return {
    name: draft?.name ?? "",
    slug: draft ? followedStoreSlug(draft.name) : "",
    description: "",
    color: draft?.color ?? DEFAULT_STORE_COLOR,
    face: draft?.face ?? createStoreFaces[0].face,
  };
}

export default function CreateStoreNewForm() {
  const draft = useStoreDraft();
  // The draft arrives with the browser, so the form starts again with it once.
  // Sending clears the draft, and that must not empty the form on screen.
  const [kept, setKept] = useState(draft);
  if (draft && draft !== kept) setKept(draft);
  const formKey = kept ? `draft-${kept.name}-${kept.color}-${kept.face}` : "draft-empty";

  return <CreateStoreForm key={formKey} seed={seedOf(kept)} rejected={null} />;
}
