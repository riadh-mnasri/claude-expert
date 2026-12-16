import type { Metadata } from "next";
import { NouveautesTimeline } from "@/components/fiches-tabs";

export const metadata: Metadata = {
  title: "Nouveautés Claude",
  description:
    "Le journal daté des évolutions de Claude, Claude Code et de la plateforme Claude, mis à jour chaque semaine.",
};

export default function NouveautesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Nouveautés Claude</h1>
        <p className="mt-3 text-muted-foreground">
          Les changements de Claude, Claude Code et de la plateforme, du plus récent au plus ancien,
          d&apos;après les journaux officiels d&apos;Anthropic.
        </p>
      </div>
      <NouveautesTimeline />
    </div>
  );
}
