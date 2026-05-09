"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Radio, ShieldCheck } from "lucide-react";
import { getHomeNotifications, getIdleDashboardModel } from "@/lib/cos";
import {
  AmbientWidgetGrid,
  HealthTrendTile,
  MacroWheel,
  MomentCanvas,
  PreferenceDock,
  RulePill,
  SourceBadge,
  TimelineRail,
} from "./core-widgets";

export function CosWallShell() {
  const dashboard = getIdleDashboardModel();
  const [preferences, setPreferences] = useState(dashboard.preferences);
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
        <section className="cos-widget-card cos-action-required rounded-[2rem] border-2 border-[color:var(--cos-amber)] bg-[color:var(--cos-panel)] p-6 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
          <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr] xl:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] px-4 py-2 text-sm font-semibold text-[color:var(--cos-amber)]">
                <Radio className="h-4 w-4" />
                Evening collision ready
              </div>
              <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-[color:var(--cos-text)] sm:text-5xl">
                COS.ai can generate the resolver surface for tonight.
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-[color:var(--cos-muted)]">
                Workout at 19:00, PSV at 20:00, low recovery, dinner not
                planned, landlord email waiting, car invoice due, and ticket
                guardrails are converging into one decision moment.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <RulePill>Never spend money without approval.</RulePill>
                <RulePill>Draft emails, never send automatically.</RulePill>
                <RulePill>Health is wellness guidance only.</RulePill>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[color:var(--cos-glass-border)] bg-black/25 p-5">
              <div className="flex items-center gap-3 text-[color:var(--cos-emerald)]">
                <ShieldCheck className="h-6 w-6" />
                <p className="text-lg font-semibold">Trusted catalog armed</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-[color:var(--cos-muted)]">
                Gemini may choose widget order and copy. React still renders
                only allowlisted COS.ai components.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {dashboard.sourceBadges.slice(0, 4).map((source) => (
                  <SourceBadge compact key={source.source} source={source} />
                ))}
              </div>
              <Link
                className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[color:var(--cos-amber)] px-5 py-3 text-base font-semibold text-[color:var(--cos-on-amber)] transition hover:scale-[0.99]"
                href="/evening"
              >
                Simulate evening collision
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        <TimelineRail items={dashboard.timeline} />
        <HealthTrendTile {...dashboard.health} />
        <MacroWheel {...dashboard.macros} />
        <PreferenceDock
          onChange={setPreferences}
          preferences={preferences}
        />
      </AmbientWidgetGrid>
    </MomentCanvas>
  );
}
