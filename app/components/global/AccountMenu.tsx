"use client";

import AccountMenuPlaceholder from "@/app/components/global/AccountMenuPlaceholder";
import AccountMenuSignedIn from "@/app/components/global/AccountMenuSignedIn";
import SignInMenu from "@/app/components/global/SignInMenu";
import { useSession } from "@/app/hooks/global/useSession";

/*
  The account area of the header (build notes 16). A public page is prepared
  before it runs, so the header cannot know who is signed in at first: until
  it does, the area keeps an empty space as wide as "Account".

  The dashboards ask for the compact one: the person icon alone at every
  width, whoever is signed in, with "Sign in" inside the menu. It is always
  44px wide, so their bar never moves.
*/
export default function AccountMenu({ compact = false }: { compact?: boolean }) {
  const session = useSession();

  if (session.status === "unknown") return <AccountMenuPlaceholder compact={compact} />;
  if (session.status === "signedOut") return <SignInMenu compact={compact} />;
  return <AccountMenuSignedIn me={session.me} compact={compact} />;
}
