import * as z from "zod/mini";
import { productIcons, type ProductIconName } from "@/app/lib/global/productIcons";
import { storeFaces, type StoreFaceId } from "@/app/lib/global/storeFaces";

/*
  The parts of catalogTypes.ts that the browser checks in more than one /bff
  answer: the search and the cart.
*/

const storeFaceSchema = z.custom<StoreFaceId>(
  (value: unknown) => typeof value === "string" && Object.hasOwn(storeFaces, value),
);

export const productIconSchema = z.custom<ProductIconName>(
  (value: unknown) => typeof value === "string" && Object.hasOwn(productIcons, value),
);

export const storeThemeSchema = z.object({
  primary_color: z.string(),
  on_color: z.string(),
  text_color: z.string(),
  tint_color: z.string(),
  face: storeFaceSchema,
  bag: z.object({
    handle: z.enum(["tote", "rope", "twist", "box"]),
    width: z.number(),
    height: z.number(),
  }),
});
