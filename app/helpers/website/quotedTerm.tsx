import type { ReactNode } from "react";
import { richMessage } from "@/app/helpers/global/richMessage";

/** Quote marks stay in the page's language, outside the isolated search term. */
export function quotedTerm(quote: string, term: string): ReactNode {
  return richMessage(quote, { term: <bdi>{term}</bdi> });
}
