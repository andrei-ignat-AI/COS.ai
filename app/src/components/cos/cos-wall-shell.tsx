"use client";

import { useMemo, useState } from "react";
import {
  getIdleDashboardModel,
  type CosActionMeta,
  type CosApprovalItem,
  type CosAuditEntry,
} from "@/lib/cos";
import {
  AmbientWidgetGrid,
  ApprovalTray,
  AuditTrailRibbon,
  HealthTrendTile,
  MacroWheel,
  MomentCanvas,
  PreferenceDock,
  SignalTile,
  TimelineRail,
} from "./core-widgets";

export function CosWallShell() {
  const dashboard = useMemo(() => getIdleDashboardModel(), []);
  const [preferences, setPreferences] = useState(dashboard.preferences);
  const [interactionNote, setInteractionNote] = useState<CosAuditEntry | null>(
    null,
  );

  function handleApprovalAction(
    action: CosActionMeta,
    item: CosApprovalItem,
  ) {
    setInteractionNote({
      id: `audit-preview-${action.id}`,
      label: "Preview action",
      detail: `${action.label} prepared for ${item.title}. No external action executed.`,
      tone: action.requiresApproval ? "amber" : "emerald",
    });
  }

  const auditEntries = interactionNote
    ? [interactionNote, ...dashboard.auditTrail]
    : dashboard.auditTrail;

  return (
    <MomentCanvas
      meta={dashboard.meta}
      preferences={preferences}
      sourceBadges={dashboard.sourceBadges}
    >
      <AmbientWidgetGrid focusMode={preferences.focusMode}>
        <TimelineRail items={dashboard.timeline} />
        <HealthTrendTile {...dashboard.health} />
        <MacroWheel {...dashboard.macros} />
        <ApprovalTray
          items={dashboard.approvals}
          onAction={handleApprovalAction}
        />
        <PreferenceDock
          onChange={setPreferences}
          preferences={preferences}
        />
        {dashboard.signals.slice(0, 1).map((signal) => (
          <SignalTile
            className="lg:col-span-2"
            key={signal.id}
            {...signal}
          />
        ))}
        <AuditTrailRibbon entries={auditEntries} />
      </AmbientWidgetGrid>
    </MomentCanvas>
  );
}
