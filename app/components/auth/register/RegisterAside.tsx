"use client";

import RegisterShopperAside from "@/app/components/auth/register/RegisterShopperAside";
import RegisterVendorAside from "@/app/components/auth/register/RegisterVendorAside";
import type { RegisterFormState } from "@/app/hooks/global/useRegisterForm";

type RegisterAsideProps = { form: RegisterFormState };

/*
  The side column follows the account type: the shopper's three steps, or the
  vendor's front as it will look.
*/
export default function RegisterAside({ form }: RegisterAsideProps) {
  if (form.accountType === "vendor") return <RegisterVendorAside form={form} />;
  return <RegisterShopperAside />;
}
