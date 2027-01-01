import * as z from "zod/mini";
import { apiProductCardSchema, paginationMetaSchema, themeSchema } from "@/app/lib/website/catalogSchemas";

/*
  GET /api/search (contracts/public.md, Search): one page of the filtered
  matches, with counts over every match whatever the store filter.
*/
export const apiSearchResultsSchema = z.object({
  data: z.array(apiProductCardSchema),
  meta: z.extend(paginationMetaSchema, {
    all_total: z.number(),
    open_stores: z.number(),
    stores: z.array(
      z.object({ slug: z.string(), name: z.string(), theme: themeSchema, matches: z.number() }),
    ),
  }),
});
