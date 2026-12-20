import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell, RegisterForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create your ECOCRAFT account.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      badge="Join ECOCRAFT"
      panelTitle="Start turning everyday waste into thoughtful craft."
      panelDescription="Create a personal ECOCRAFT account to organize recycling habits, save upcycling projects, and join fellow makers."
      title="Create your account"
      subtitle="Fill in your details below to get started."
      footerPrompt="Already have an account?"
      footerLinkLabel="Sign in"
      footerLinkHref="/login"
    >
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="h-80 animate-pulse rounded-lg bg-surface-muted"
          />
        }
      >
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
