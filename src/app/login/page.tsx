import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell, LoginForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your ECOCRAFT account.",
};

export default function LoginPage() {
  return (
    <AuthShell
      badge="Welcome Back"
      panelTitle="Return to your sustainable craft space."
      panelDescription="Sign in to access your saved reuse guides, material collection, and community conversations."
      title="Sign in to ECOCRAFT"
      subtitle="Enter your email address and password to continue."
      footerPrompt="New to ECOCRAFT?"
      footerLinkLabel="Create an account"
      footerLinkHref="/register"
    >
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="h-64 animate-pulse rounded-lg bg-surface-muted"
          />
        }
      >
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
