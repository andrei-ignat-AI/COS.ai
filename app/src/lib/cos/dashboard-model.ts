import {
  getAllHouseholdFeeds,
  getCalendarFeed,
  getCarLedger,
  getFootballTicketAlerts,
  getHealthSnapshot,
  getInboxItems,
  getMacroSnapshot,
  getScenarioMeta,
  getTonightSignals,
  getUiPreferences,
  getUserRules,
  type MacroMealOption,
  type TonightSignalIcon,
} from "./fake-household-data";

export type CosUiAccent = "cobalt" | "amber" | "emerald";

export type CosUiPreferences = {
  accent: CosUiAccent;
  largeText: boolean;
  highContrast: boolean;
  relaxedDensity: boolean;
  focusMode: boolean;
  favoriteTeamMode: string;
};

export type CosWidgetTone =
  | "amber"
  | "cobalt"
  | "emerald"
  | "health"
  | "nutrition"
  | "sport"
  | "finance"
  | "inbox"
  | "neutral";

export type CosWidgetStatus =
  | "calm"
  | "pending"
  | "warning"
  | "approvalRequired"
  | "resolved";

export type CosActionIntent =
  | "review"
  | "approve"
  | "dismiss"
  | "snooze"
  | "arm"
  | "inspect";

export type CosActionMeta = {
  id: string;
  label: string;
  intent: CosActionIntent;
  requiresApproval: boolean;
  disabled?: boolean;
  reason?: string;
};

export type CosSourceMeta = {
  source: string;
  timestamp: string;
  confidence: number;
};

export type CosSignalTileModel = {
  id: string;
  label: string;
  detail: string;
  icon: TonightSignalIcon;
  tone: CosWidgetTone;
  status: CosWidgetStatus;
  priority: number;
  source: CosSourceMeta;
};

export type CosTimelineItem = {
  id: string;
  time: string;
  title: string;
  detail: string;
  tone: CosWidgetTone;
  status: CosWidgetStatus;
  source: CosSourceMeta;
};

export type CosApprovalItem = {
  id: string;
  title: string;
  detail: string;
  tone: CosWidgetTone;
  status: CosWidgetStatus;
  source: CosSourceMeta;
  rule: string;
  actions: CosActionMeta[];
};

export type CosAuditEntry = {
  id: string;
  label: string;
  detail: string;
  tone: CosWidgetTone;
};

type SourceLike = {
  source: string;
  timestamp: string;
  confidence: number;
};

function sourceMeta(feed: SourceLike): CosSourceMeta {
  return {
    source: feed.source,
    timestamp: feed.timestamp,
    confidence: feed.confidence,
  };
}

function timeLabel(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Amsterdam",
  }).format(new Date(iso));
}

function sourceFor(source: string): CosSourceMeta {
  const feed = Object.values(getAllHouseholdFeeds()).find(
    (candidate) => candidate.source === source,
  );

  return feed
    ? sourceMeta(feed)
    : { source, timestamp: "", confidence: 0.8 };
}

function ruleFor(ruleId: string): string {
  const rule = getUserRules().records.find((record) => record.id === ruleId);
  return rule?.rule ?? "Human approval required before consequential actions.";
}

function normalizeTone(tone: "cobalt" | "amber" | "emerald"): CosWidgetTone {
  return tone;
}

function statusForTone(tone: "cobalt" | "amber" | "emerald"): CosWidgetStatus {
  if (tone === "amber") return "warning";
  if (tone === "emerald") return "resolved";
  return "pending";
}

function normalizePreferences(): CosUiPreferences {
  const preferences = getUiPreferences().records[0];

  return {
    accent: preferences.accentColor === "electric cobalt" ? "cobalt" : "amber",
    largeText: preferences.textSize === "large readable",
    highContrast: preferences.contrast === "high",
    relaxedDensity: preferences.density === "relaxed",
    focusMode: false,
    favoriteTeamMode: preferences.favoriteTeamMode,
  };
}

export function getIdleDashboardModel() {
  const meta = getScenarioMeta();
  const calendar = getCalendarFeed();
  const health = getHealthSnapshot();
  const macros = getMacroSnapshot();
  const inbox = getInboxItems();
  const carLedger = getCarLedger();
  const footballTickets = getFootballTicketAlerts();
  const preferences = normalizePreferences();

  const healthRecord = health.records[0];
  const macroRecord = macros.records[0];
  const inboxItem = inbox.records[0];
  const carInvoice = carLedger.records[0];
  const ticketAlert = footballTickets.records[0];
  const workout = calendar.records.find((event) => event.kind === "routine");
  const match = calendar.records.find((event) => event.kind === "match");

  const proteinTargetGrams = 140;
  const proteinProgressPercent = Math.round(
    ((proteinTargetGrams - macroRecord.proteinRemainingGrams) /
      proteinTargetGrams) *
      100,
  );

  const sourceBadges = Object.values(getAllHouseholdFeeds()).map((feed) =>
    sourceMeta(feed),
  );

  const signals: CosSignalTileModel[] = getTonightSignals().map(
    (signal, index) => ({
      id: signal.id,
      label: signal.label,
      detail: signal.detail,
      icon: signal.icon,
      tone: normalizeTone(signal.tone),
      status: statusForTone(signal.tone),
      priority: index + 1,
      source: sourceFor(signal.source),
    }),
  );

  const timeline: CosTimelineItem[] = [
    {
      id: "timeline-dinner-open",
      time: timeLabel(macroRecord.suggestedDinnerTime),
      title: "Dinner",
      detail: macroRecord.dinnerPlanned
        ? "Dinner already planned."
        : "Not planned. Fast high-protein options are available.",
      tone: "nutrition",
      status: macroRecord.dinnerPlanned ? "calm" : "warning",
      source: sourceMeta(macros),
    },
    {
      id: workout?.id ?? "timeline-workout",
      time: workout ? timeLabel(workout.startTime) : "19:00",
      title: "Workout routine pending",
      detail:
        healthRecord.recoveryLabel === "low"
          ? "Pending. Recovery suggests a lighter session."
          : "Pending routine slot.",
      tone: "health",
      status: "approvalRequired",
      source: sourceMeta(calendar),
    },
    {
      id: match?.id ?? "timeline-psv",
      time: match ? timeLabel(match.startTime) : "20:00",
      title: "PSV kickoff",
      detail: "Pinned. The evening plan should protect this window.",
      tone: "sport",
      status: "calm",
      source: sourceFor("PSV FanFeed Mock"),
    },
  ];

  const approvals: CosApprovalItem[] = [
    {
      id: inboxItem.id,
      title: "Landlord email waiting",
      detail: inboxItem.requestedAction,
      tone: "inbox",
      status: "approvalRequired",
      source: sourceMeta(inbox),
      rule: ruleFor(inboxItem.ruleId),
      actions: [
        {
          id: "review-landlord-draft",
          label: "Review draft",
          intent: "review",
          requiresApproval: true,
        },
      ],
    },
    {
      id: ticketAlert.id,
      title: "PSV ticket guardrail",
      detail: `${ticketAlert.ticketCount} seats at EUR ${ticketAlert.priceEachEur} each. Alert-only under EUR ${ticketAlert.budgetGuardrailEur}.`,
      tone: "sport",
      status: "pending",
      source: sourceMeta(footballTickets),
      rule: ruleFor(ticketAlert.ruleId),
      actions: [
        {
          id: "inspect-ticket-alert",
          label: "Inspect alert",
          intent: "inspect",
          requiresApproval: false,
          reason: "Never buys automatically.",
        },
      ],
    },
    {
      id: carInvoice.id,
      title: "Car invoice due tomorrow",
      detail: `EUR ${carInvoice.amountEur.toFixed(2)} inside expected range EUR ${carInvoice.expectedRangeEur.min}-EUR ${carInvoice.expectedRangeEur.max}.`,
      tone: "finance",
      status: "pending",
      source: sourceMeta(carLedger),
      rule: ruleFor(carInvoice.ruleId),
      actions: [
        {
          id: "queue-car-reminder",
          label: "Queue reminder",
          intent: "snooze",
          requiresApproval: false,
          reason: "Payment still requires approval.",
        },
      ],
    },
  ];

  const auditTrail: CosAuditEntry[] = [
    {
      id: "audit-demo-mode",
      label: "Demo mode",
      detail: "All data is seeded fake household data for reliable judging.",
      tone: "neutral",
    },
    {
      id: "audit-approval-gate",
      label: "Approval gate",
      detail: "No email, ticket, calendar, or payment action runs automatically.",
      tone: "emerald",
    },
    {
      id: "audit-sources-loaded",
      label: "Sources loaded",
      detail: `${sourceBadges.length} mock feeds are active with provenance badges.`,
      tone: "cobalt",
    },
  ];

  return {
    meta: {
      brand: "COS.ai",
      subtitle: "Chief Operating System",
      mode: meta.mode,
      household: meta.household,
      location: meta.location,
      time: timeLabel(meta.localTime),
      sourceCode: "SENS-01",
    },
    preferences,
    sourceBadges,
    signals,
    timeline,
    approvals,
    auditTrail,
    health: {
      source: sourceMeta(health),
      sleepDuration: healthRecord.sleepDuration,
      restingHeartRateDeltaBpm: healthRecord.restingHeartRateDeltaBpm,
      hrvTrend: healthRecord.hrvTrend,
      recoveryLabel: healthRecord.recoveryLabel,
      recommendation: healthRecord.recommendation,
    },
    macros: {
      source: sourceMeta(macros),
      caloriesRemaining: macroRecord.caloriesRemaining,
      proteinRemainingGrams: macroRecord.proteinRemainingGrams,
      proteinTargetGrams,
      proteinProgressPercent,
      dinnerPlanned: macroRecord.dinnerPlanned,
      mealTimeBudgetMinutes: macroRecord.mealTimeBudgetMinutes,
      bestMeal: macroRecord.mealOptions[0] as MacroMealOption | undefined,
      mealOptions: macroRecord.mealOptions,
    },
    summary: {
      activeSignals: signals.length,
      approvalItems: approvals.filter(
        (item) => item.status === "approvalRequired" || item.status === "pending",
      ).length,
      irreversibleActionsTaken: 0,
    },
  };
}
