import * as z from "zod/mini";
import { adminOrderStoreSchema } from "@/app/lib/dashboard/adminOrderSchemas";
import { paginationMetaSchema } from "@/app/lib/website/catalogSchemas";

/*
  The admin's user list as Laravel sends it (contracts/admin.md, User list).
  adminUserMappers.ts turns it into adminTypes.ts.
*/

const userSchema = z.object({
  id: z.int(),
  name: z.string(),
  email: z.string(),
  joined_at: z.string(),
  is_platform_admin: z.boolean(),
  is_demo: z.boolean(),
  orders_count: z.int(),
  store: z.nullable(adminOrderStoreSchema),
});

export const apiAdminUserListSchema = z.object({
  data: z.array(userSchema),
  meta: z.object({
    ...paginationMetaSchema.shape,
    counts: z.object({ all: z.int(), shopper: z.int(), owner: z.int(), admin: z.int() }),
    hides_people: z.boolean(),
  }),
});

export type ApiAdminUser = z.infer<typeof userSchema>;
export type ApiAdminUserList = z.infer<typeof apiAdminUserListSchema>;
