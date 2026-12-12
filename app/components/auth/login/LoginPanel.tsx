"use client";

import LoginForm from "@/app/components/auth/login/LoginForm";
import LoginIllustration from "@/app/components/auth/login/LoginIllustration";
import { useSignInForm } from "@/app/hooks/global/useSignInForm";

/*
  The login page body: the street image panel at the start and the form
  panel at the end, one rounded panel on canvas white from 1080px up. Below
  that they stack, the image shrinking to a 220px banner above the form.
  Both columns share one form state, so a demo account fills the form.
*/
export default function LoginPanel() {
  const form = useSignInForm();

  return (
    <div className="overflow-hidden rounded-2xl border border-kerb-line bg-canvas-white lg:grid lg:min-h-[44rem] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
      <LoginIllustration />
      <LoginForm form={form} />
    </div>
  );
}
