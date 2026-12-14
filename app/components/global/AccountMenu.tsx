"use client";

import AccountMenuPlaceholder from "@/app/components/global/AccountMenuPlaceholder";
import AccountMenuSignedIn from "@/app/components/global/AccountMenuSignedIn";
import SignInMenu from "@/app/components/global/SignInMenu";
import { useSession } from "@/app/hooks/global/useSession";

/*
  The account area of the header (build notes 16). A public page is prepared
  before it runs, so the header cannot know who is signed in at first: until
  it does, the area keeps an empty space as wide as "Account".
*/
export default function AccountMenu() {
  const session = useSession();

  if (session.status === "unknown") return <AccountMenuPlaceholder />;
  if (session.status === "signedOut") return <SignInMenu />;
  return <AccountMenuSignedIn me={session.me} />;
}
