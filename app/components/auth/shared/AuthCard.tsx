import type { ReactNode } from "react";

/*
  The white auth card. It stands on a Night Ink kerb and the Pavement Deep
  road, like a shopfront on the street. Shared by forgot password and verify email.
*/
export default function AuthCard({ children }: { children: ReactNode }) {
  return (
    <section className="flex flex-col">
      <div className="rounded-t-2xl rounded-b-md border border-kerb-line bg-canvas-white p-6 sm:p-8">
        {children}
      </div>
      <div className="-mx-2 h-3 rounded-sm bg-night-ink" aria-hidden="true" />
      <div className="-mx-2 h-4 rounded-b-sm bg-pavement-deep" aria-hidden="true" />
    </section>
  );
}
