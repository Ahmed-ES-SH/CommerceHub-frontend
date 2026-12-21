"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { serverDataMoved } from "@/app/helpers/dashboard/serverDataMoved";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { AdminCategoryAnswer } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type CategoryRequest = (tree: AdminCategory[], locale: Locale) => Promise<AdminCategoryAnswer>;

/* The categories on the page, and the one way to change them. A changed tree stays until the server sends another one. */
export function useAdminCategoryTree(serverTree: AdminCategory[]) {
  const locale = useLocale();
  const router = useRouter();
  const [changed, setChanged] = useState<{ source: AdminCategory[]; tree: AdminCategory[] } | null>(null);
  const [busy, setBusy] = useState(false);
  const tree = changed && !serverDataMoved(changed.source, serverTree) ? changed.tree : serverTree;

  async function send(request: CategoryRequest): Promise<AdminCategoryAnswer> {
    setBusy(true);
    const answer = await request(tree, locale).finally(() => setBusy(false));
    if (answer.ok) setChanged({ source: serverTree, tree: answer.data });
    if (answer.ok || answer.code === "VALIDATION_FAILED" || answer.code === "CATEGORY_IN_USE") {
      router.refresh();
    }
    return answer;
  }

  return { tree, busy, send };
}

export type AdminCategoryTreeState = ReturnType<typeof useAdminCategoryTree>;
