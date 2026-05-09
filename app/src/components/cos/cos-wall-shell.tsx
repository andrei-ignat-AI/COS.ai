"use client";

import Link from "next/link";
import { Radio, ShieldCheck } from "lucide-react";
import {
  getHomeNotifications,
  getIdleDashboardModel,
  getPersonaCards,
} from "@/lib/cos";
import {
  AmbientWidgetGrid,
  MomentCanvas,
  RulePill,
  SourceBadge,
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
      quickLinks={personas.map((persona) => ({
        href: persona.route,
        label: `${persona.name} · ${persona.role}`,
      }))}
      sidebarCopy="Choose Ignat, George, or Marta. COS.ai will generate a different trusted widget surface for each person."
      sidebarTitle="Notification center"
      sourceBadges={dashboard.sourceBadges}
    >
      <AmbientWidgetGrid focusMode={preferences.focusMode}>
        <section className="cos-widget-card cos-action-required rounded-[2rem] border-2 border-[color:var(--cos-amber)] bg-[color:var(--cos-panel)] p-4 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
          <div className="grid gap-4 xl:grid-cols-[1.45fr_0.55fr] xl:items-center">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] px-3 py-1.5 text-xs font-semibold text-[color:var(--cos-amber)]">
                <Radio className="h-4 w-4" />
                Multi-persona GenUI ready
              </div>
              <h1 className="max-w-4xl text-2xl font-semibold leading-tight text-[color:var(--cos-text)] sm:text-3xl">
                COS.ai generates different interfaces for different lives.
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[color:var(--cos-muted)]">
                Ignat gets an evening protein and PSV resolver. George gets a
                finance and world-news command center. Marta gets a large-text
                household care surface. Same safe widget catalog, different
                Gemini-planned UI.
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {personas.map((persona) => (
                  <Link
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] px-3 py-2 text-center text-sm font-semibold text-[color:var(--cos-soft)] transition hover:border-[color:var(--cos-user-accent)] hover:text-[color:var(--cos-text)]"
                    href={persona.route}
                    key={persona.id}
                  >
                    {persona.name} · {persona.role}
                  </Link>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <RulePill>Never spend money without approval.</RulePill>
                <RulePill>Draft emails, never send automatically.</RulePill>
                <RulePill>Model plans widgets, React renders safely.</RulePill>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[color:var(--cos-glass-border)] bg-black/25 p-3">
              <div className="flex items-center gap-3 text-[color:var(--cos-emerald)]">
                <ShieldCheck className="h-5 w-5" />
                <p className="text-base font-semibold">Trusted catalog armed</p>
              </div>
              <p className="mt-2 text-xs leading-5 text-[color:var(--cos-muted)]">
                Gemini may choose widget order, copy, and emphasis per person.
                It never controls raw HTML, raw CSS, trades, purchases, or
                emails.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {dashboard.sourceBadges.slice(0, 3).map((source) => (
                  <SourceBadge compact key={source.source} source={source} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 lg:col-span-6 lg:grid-cols-3 xl:col-span-8">
          {personas.map((persona) => (
            <PersonaLaunchCard compact key={persona.id} persona={persona} />
          ))}
        </section>
      </AmbientWidgetGrid>
    </MomentCanvas>
  );
}
