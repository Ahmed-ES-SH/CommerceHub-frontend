import { matchingText } from "@/app/helpers/dashboard/adminIndex";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

function matches(category: AdminCategory, q: string): boolean {
  return matchingText(category.name, q) || matchingText(category.name_ar, q);
}

/** A main category that matches keeps everything inside it; a match inside brings its main category along. */
export function matchingCategories(tree: AdminCategory[], q: string): AdminCategory[] {
  return tree.flatMap((main) => {
    if (matches(main, q)) return [main];
    const children = main.children.filter((child) => matches(child, q));
    return children.length > 0 ? [{ ...main, children }] : [];
  });
}
