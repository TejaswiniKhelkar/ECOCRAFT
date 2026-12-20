import type { Metadata } from "next";
import { Suspense } from "react";
import { AiWorkspaceView } from "@/components/workspace";
import { verifySession } from "@/lib/auth/dal";

export const metadata: Metadata = {
  title: "AI Workspace",
  description:
    "ECOCRAFT AI Workspace interface for material identification and reuse guidance.",
};

async function AiWorkspaceContent() {
  const user = await verifySession("/ai-workspace");
  return <AiWorkspaceView user={user} />;
}

export default function AiWorkspacePage() {
  return (
    <Suspense
      fallback={
        <div aria-hidden="true" className="space-y-6 pb-8">
          <div className="h-24 animate-pulse rounded-xl bg-surface-muted" />
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="h-80 animate-pulse rounded-xl bg-surface-muted lg:col-span-8" />
            <div className="h-80 animate-pulse rounded-xl bg-surface-muted lg:col-span-4" />
          </div>
        </div>
      }
    >
      <AiWorkspaceContent />
    </Suspense>
  );
}
