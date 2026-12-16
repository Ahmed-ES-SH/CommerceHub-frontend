"use client";

import RegisterShopperAside from "@/app/components/auth/register/RegisterShopperAside";
import RegisterVendorAside from "@/app/components/auth/register/RegisterVendorAside";
import type { RegisterFormState } from "@/app/hooks/global/useRegisterForm";

type RegisterAsideProps = { form: RegisterFormState };

// ChoiceCards gives the second account-type radio this id.
const VENDOR_RADIO_ID = "register-account-type-1";

/*
  The side column follows the account type: the shopper's three steps, or the
  vendor's front as it will look. Switching from the shopper's line unmounts
  that line, so focus moves on to the vendor radio it just selected.
*/
export default function RegisterAside({ form }: RegisterAsideProps) {
  function switchToVendor() {
    form.changeAccountType("vendor");
    requestAnimationFrame(() => document.getElementById(VENDOR_RADIO_ID)?.focus());
  }

  if (form.accountType === "vendor") return <RegisterVendorAside form={form} />;
  return <RegisterShopperAside onSwitchToVendor={switchToVendor} />;
}
