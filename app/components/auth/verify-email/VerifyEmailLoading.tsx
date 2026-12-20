import AuthCard from "@/app/components/auth/shared/AuthCard";

/* The card while the server checks who is asking: its shape, so the page does not jump. */
export default function VerifyEmailLoading() {
  return (
    <div aria-hidden="true">
      <AuthCard>
        <div className="h-[420px] rounded-xl bg-pavement motion-safe:animate-pulse" />
      </AuthCard>
    </div>
  );
}
