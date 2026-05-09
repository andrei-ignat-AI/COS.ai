"use client";

import { Radio, ShieldCheck } from "lucide-react";
import {
  getHomeNotifications,
  getIdleDashboardModel,
  getPersonaCards,
} from "@/lib/cos";
import {
  AmbientWidgetGrid,
  HealthTrendTile,
  MacroWheel,
  MomentCanvas,
  RulePill,
  SourceBadge,
  TimelineRail,
} from "./core-widgets";
import { PersonaLaunchCard } from "./persona-widgets";

export function CosWallShell() {
  const dashboard = getIdleDashboardModel();
  const personas = getPersonaCards();
  const preferences = dashboard.preferences;
  const notifications = getHomeNotifications(dashboard.sourceBadges.length);

  return (
    <MomentCanvas
      meta={dashboard.meta}
      notifications={notifications}
      preferences={preferences}
      sidebarCopy="Sources are ready, approval gates are active, and the next click starts the generated evening resolver."
      sidebarTitle="Notification center"
      sourceBadges={dashboard.sourceBadges}
    >
      <AmbientWidgetGrid focusMode={preferences.focusMode}>
        <section className="cos-widget-card cos-action-required rounded-[2rem] border-2 border-[color:var(--cos-amber)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
          <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr] xl:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] px-4 py-2 text-sm font-semibold text-[color:var(--cos-amber)]">
                <Radio className="h-4 w-4" />
                Multi-persona GenUI ready
              </div>
              <h1 className="max-w-4xl text-3xl font-semibold leading-tight text-[color:var(--cos-text)] sm:text-4xl">
                COS.ai generates different interfaces for different lives.
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-[color:var(--cos-muted)]">
                Ignat gets an evening protein and PSV resolver. George gets a
                finance and world-news command center. Marta gets a large-text
                household care surface. Same safe widget catalog, different
                Gemini-planned UI.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <RulePill>Never spend money without approval.</RulePill>
                <RulePill>Draft emails, never send automatically.</RulePill>
                <RulePill>Model plans widgets, React renders safely.</RulePill>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[color:var(--cos-glass-border)] bg-black/25 p-4">
              <div className="flex items-center gap-3 text-[color:var(--cos-emerald)]">
                <ShieldCheck className="h-6 w-6" />
                <p className="text-lg font-semibold">Trusted catalog armed</p>
              </div>
              <p className="mt-2 text-sm leading-6 text-[color:var(--cos-muted)]">
                Gemini may choose widget order, copy, and emphasis per person.
                It never controls raw HTML, raw CSS, trades, purchases, or
                emails.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {dashboard.sourceBadges.slice(0, 3).map((source) => (
                  <SourceBadge compact key={source.source} source={source} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 lg:col-span-6 xl:col-span-8 xl:grid-cols-3">
          {personas.map((persona) => (
            <PersonaLaunchCard key={persona.id} persona={persona} />
          ))}
        </section>

        <TimelineRail items={dashboard.timeline} />
        <HealthTrendTile {...dashboard.health} />
        <MacroWheel {...dashboard.macros} />
      </AmbientWidgetGrid>
    </MomentCanvas>
  );
}
