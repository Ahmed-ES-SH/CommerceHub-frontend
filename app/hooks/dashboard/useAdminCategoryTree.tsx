"use client";

import { useState } from "react";
import { serverDataMoved } from "@/app/helpers/dashboard/serverDataMoved";
import { useAdminActionScenario } from "@/app/hooks/dashboard/useAdminActionScenario";
import type { AdminCategoryAnswer } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

type CategoryRequest = (tree: AdminCategory[], scenario: string) => Promise<AdminCategoryAnswer>;

/* The categories on the page, and the one way to change them. A changed tree stays until the server sends another one. */
export function useAdminCategoryTree(serverTree: AdminCategory[]) {
  const scenario = useAdminActionScenario();
  const [changed, setChanged] = useState<{ source: AdminCategory[]; tree: AdminCategory[] } | null>(null);
  const [busy, setBusy] = useState(false);
  const tree = changed && !serverDataMoved(changed.source, serverTree) ? changed.tree : serverTree;

  async function send(request: CategoryRequest): Promise<AdminCategoryAnswer> {
    setBusy(true);
    const answer = await request(tree, scenario).finally(() => setBusy(false));
    if (answer.ok) setChanged({ source: serverTree, tree: answer.data });
    return answer;
  }

  return { tree, busy, send };
}

export type AdminCategoryTreeState = ReturnType<typeof useAdminCategoryTree>;
