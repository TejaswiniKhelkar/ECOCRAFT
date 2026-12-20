import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardView } from "@/components/dashboard";
import { verifySession } from "@/lib/auth/dal";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your ECOCRAFT workspace dashboard and quick actions.",
};

async function DashboardContent() {
  const user = await verifySession("/dashboard");
  return <DashboardView user={user} />;
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div aria-hidden="true" className="space-y-6 pb-8">
          <div className="h-24 animate-pulse rounded-xl bg-surface-muted" />
          <div className="h-36 animate-pulse rounded-xl bg-surface-muted" />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <div className="h-48 animate-pulse rounded-xl bg-surface-muted" />
            <div className="h-48 animate-pulse rounded-xl bg-surface-muted" />
            <div className="h-48 animate-pulse rounded-xl bg-surface-muted" />
            <div className="h-48 animate-pulse rounded-xl bg-surface-muted" />
          </div>
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
