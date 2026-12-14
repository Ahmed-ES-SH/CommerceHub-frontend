"use client";

import type { ReactNode } from "react";
import RegisterAside from "@/app/components/auth/register/RegisterAside";
import RegisterForm from "@/app/components/auth/register/RegisterForm";
import type { AccountType } from "@/app/helpers/global/mockRegister";
import { useRegisterForm } from "@/app/hooks/global/useRegisterForm";

type RegisterPanelProps = {
  /** The page heading, rendered on the server and placed above the card. */
  heading: ReactNode;
  /** The id of the page heading, which labels the form. */
  labelledBy: string;
  /** The account type the page opens with. */
  initialType: AccountType;
  /** The development state switch (app/helpers/global/getMockScenario.ts). */
  scenario: string;
};

/*
  The page body: the registration card at the start and the aside at the end
  (stacked under the card below 1080px), like Forgot password. The card and
  the aside share one form state, so the aside follows the account type.
*/
export default function RegisterPanel({
  heading,
  labelledBy,
  initialType,
  scenario,
}: RegisterPanelProps) {
  const form = useRegisterForm({ initialType, scenario });

  return (
    <div className="grid items-start gap-x-16 gap-y-16 lg:grid-cols-[minmax(0,32rem)_minmax(0,30rem)] lg:justify-between">
      <div>
        {heading}
        <RegisterForm form={form} labelledBy={labelledBy} />
      </div>
      <RegisterAside form={form} />
    </div>
  );
}
