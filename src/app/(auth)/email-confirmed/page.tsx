import type { Metadata } from "next";

import { signOut } from "@/app/(auth)/actions";
import { AuthCard } from "@/components/auth/auth-card";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Account Confirmed" };

export default function EmailConfirmedPage() {
  return (
    <AuthCard
      title="Account Confirmed"
      subtitle="Your email address has been verified. Sign in to continue to EssayMarker."
    >
      <div className="auth-success">
        <span className="auth-success-icon email-confirmed-icon" aria-hidden="true">
          <CheckIcon size={24} />
        </span>
        <p role="status">Your EssayMarker account is ready.</p>
        <form action={signOut} className="email-confirmed-action">
          <button className="button button-primary" type="submit">
            Continue to Sign In
            <ArrowRightIcon />
          </button>
        </form>
      </div>
    </AuthCard>
  );
}
