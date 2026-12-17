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
  /** The return path from the address, kept through the sign-in links; loginLink() checks it. */
  next?: string;
};

/*
  The page body: the registration card at the start and the aside at the end
  (stacked under the card below 1080px), like Forgot password. The card and
  the aside share one form state, so the aside follows the account type. The
  aside sticks beside the form from 1080px up, so it never leaves a short
  column of empty pavement.
*/
export default function RegisterPanel({
  heading,
  labelledBy,
  initialType,
  scenario,
  next,
}: RegisterPanelProps) {
  const form = useRegisterForm({ initialType, scenario });

  return (
    <div className="grid items-start gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,32rem)_minmax(0,26rem)] lg:justify-center">
      <div>
        {heading}
        <RegisterForm form={form} labelledBy={labelledBy} next={next} />
      </div>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <RegisterAside form={form} />
      </div>
    </div>
  );
}
