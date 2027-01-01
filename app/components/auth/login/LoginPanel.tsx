"use client";

import LoginForm from "@/app/components/auth/login/LoginForm";
import LoginStoreWall, { type LoginStore } from "@/app/components/auth/login/LoginStoreWall";
import { useSignInForm } from "@/app/hooks/global/useSignInForm";
import type { DemoAccount } from "@/app/lib/global/demoAccounts";

type LoginPanelProps = { stores: LoginStore[]; demoAccounts: readonly DemoAccount[] | null };

/*
  The login page body: the store wall at the start and the form at the end,
  one rounded panel on canvas white from 1080px up. Below that the wall is
  hidden, so the form starts near the top of the page. Both columns share one
  form state, so a demo account fills the form.
*/
export default function LoginPanel({ stores, demoAccounts }: LoginPanelProps) {
  const form = useSignInForm();

  return (
    <div className="overflow-hidden rounded-2xl border border-kerb-line bg-canvas-white lg:grid lg:min-h-[44rem] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
      <LoginStoreWall stores={stores} />
      <LoginForm form={form} demoAccounts={demoAccounts} />
    </div>
  );
}
