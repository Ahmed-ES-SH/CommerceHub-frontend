import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

/*
  Reading and changing the two levels of categories. The sample helpers
  answer with the changed tree, where the API is read again.
*/

export function findCategory(tree: AdminCategory[], id: string | null): AdminCategory | null {
  return tree.flatMap((main) => [main, ...main.children]).find((category) => category.id === id) ?? null;
}

/** The categories in one place: inside a main category, or the main categories themselves. */
export function categoriesInside(tree: AdminCategory[], parentId: string | null): AdminCategory[] {
  return parentId === null ? tree : (tree.find((main) => main.id === parentId)?.children ?? []);
}

export function countInside(tree: AdminCategory[]): number {
  return tree.reduce((total, main) => total + main.children.length, 0);
}

/** A main category shows the products of the categories inside it, because it holds none itself. */
function withSums(tree: AdminCategory[]): AdminCategory[] {
  return tree.map((main) => ({
    ...main,
    product_count: main.children.reduce((total, child) => total + child.product_count, 0),
  }));
}

/** Puts the category at the end of its place. */
export function withAddedCategory(tree: AdminCategory[], added: AdminCategory): AdminCategory[] {
  if (added.parent_id === null) return withSums([...tree, added]);
  return withSums(
    tree.map((main) => (main.id === added.parent_id ? { ...main, children: [...main.children, added] } : main)),
  );
}

export function withoutCategory(tree: AdminCategory[], id: string): AdminCategory[] {
  return withSums(
    tree
      .filter((main) => main.id !== id)
      .map((main) => ({ ...main, children: main.children.filter((child) => child.id !== id) })),
  );
}

/** Replaces the category where it stands. One that moved goes to the end of its new place. */
export function withChangedCategory(tree: AdminCategory[], changed: AdminCategory): AdminCategory[] {
  const before = findCategory(tree, changed.id);
  if (before?.parent_id !== changed.parent_id) {
    return withAddedCategory(withoutCategory(tree, changed.id), changed);
  }
  const replace = (category: AdminCategory) => (category.id === changed.id ? changed : category);
  return withSums(tree.map((main) => replace({ ...main, children: main.children.map(replace) })));
}
