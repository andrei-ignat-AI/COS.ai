import { z } from "zod";
import {
  getAllHouseholdFeeds,
  getCarLedger,
  getFootballTicketAlerts,
  getInboxItems,
  getMacroSnapshot,
  getUserRules,
  type MacroMealOption,
} from "./fake-household-data";
import {
  getIdleDashboardModel,
  type CosSourceMeta,
  type CosUiPreferences,
  type CosWidgetTone,
} from "./dashboard-model";

export type CosDemoStage = "collision" | "resolver" | "final";

export type CosNotificationEvent = {
  id: string;
  label: string;
  detail: string;
  tone: CosWidgetTone;
};

export type CosResolverDecisionState = {
  selectedMealId: string | null;
  workoutChoice: "pending" | "lighter";
  ticketWatchArmed: boolean;
  landlordEmailApproved: boolean;
  carInvoiceSnoozed: boolean;
  finalized: boolean;
};

export const resolverWidgetComponentValues = [
  "TimelineRail",
  "MealOptionShelf",
  "WorkoutRecoveryCard",
  "TicketGuardrailCard",
  "EmailApprovalDiff",
  "BillReminderCard",
  "FinalPlanCard",
] as const;

export const resolverWidgetPlanSchema = z.object({
  summary: z.string().min(12).max(240),
  generatedBy: z.string().min(3).max(80),
  widgets: z
    .array(
      z.object({
        component: z.enum(resolverWidgetComponentValues),
        priority: z.number().int().min(1).max(9),
        size: z.enum(["compact", "medium", "wide", "hero"]),
        title: z.string().min(3).max(80),
        copy: z.string().min(8).max(220),
        reason: z.string().min(8).max(220),
      }),
    )
    .min(5)
    .max(7),
  auditNote: z.string().min(8).max(220),
});

export type ResolverWidgetPlan = z.infer<typeof resolverWidgetPlanSchema>;
export type ResolverWidget = ResolverWidgetPlan["widgets"][number];

export type WidgetPlanApiResponse = {
  ok: boolean;
  source: "gemini" | "fallback";
  model: string;
  reason?: string;
  plan: ResolverWidgetPlan;
};

export type ResolverDataModel = {
  dashboard: ReturnType<typeof getIdleDashboardModel>;
  meals: MacroMealOption[];
  sources: {
    macros: CosSourceMeta;
    inbox: CosSourceMeta;
    car: CosSourceMeta;
    tickets: CosSourceMeta;
  };
  rules: {
    email: string;
    tickets: string;
    money: string;
    health: string;
    calendar: string;
  };
  draftEmail: {
    subject: string;
    original: string;
    draft: string;
  };
  bill: {
    amountLabel: string;
    dueLabel: string;
    expectedRangeLabel: string;
  };
  ticket: {
    seatsLabel: string;
    priceLabel: string;
    ruleLabel: string;
  };
};

function sourceMeta(feed: {
  source: string;
  timestamp: string;
  confidence: number;
}): CosSourceMeta {
  return {
    source: feed.source,
    timestamp: feed.timestamp,
    confidence: feed.confidence,
  };
}

function ruleText(domain: keyof ResolverDataModel["rules"]) {
  return (
    getUserRules().records.find((record) => record.domain === domain)?.rule ??
    "Ask before taking consequential action."
  );
}

export function getInitialResolverDecisions(): CosResolverDecisionState {
  return {
    selectedMealId: null,
    workoutChoice: "pending",
    ticketWatchArmed: false,
    landlordEmailApproved: false,
    carInvoiceSnoozed: false,
    finalized: false,
  };
}

export function getHomeNotifications(
  count: number,
): CosNotificationEvent[] {
  return [
    {
      id: "home-sources-ready",
      label: "Sources ready",
      detail: `${count} seeded mock feeds loaded with provenance.`,
      tone: "emerald",
    },
    {
      id: "home-approval-gate",
      label: "Approval gate active",
      detail: "Email, calendar, ticket, and payment actions require approval.",
      tone: "cobalt",
    },
    {
      id: "home-latest",
      label: "Latest event",
      detail: "Workout, PSV kickoff, low recovery, and dinner gap are converging.",
      tone: "amber",
    },
  ];
}

export function getResolverDataModel(): ResolverDataModel {
  const dashboard = getIdleDashboardModel();
  const macros = getMacroSnapshot();
  const inbox = getInboxItems();
  const car = getCarLedger();
  const tickets = getFootballTicketAlerts();
  const macroRecord = macros.records[0];
  const inboxItem = inbox.records[0];
  const carInvoice = car.records[0];
  const ticketAlert = tickets.records[0];

  return {
    dashboard,
    meals: macroRecord.mealOptions,
    sources: {
      macros: sourceMeta(macros),
      inbox: sourceMeta(inbox),
      car: sourceMeta(car),
      tickets: sourceMeta(tickets),
    },
    rules: {
      email: ruleText("email"),
      tickets: ruleText("tickets"),
      money: ruleText("money"),
      health: ruleText("health"),
      calendar: ruleText("calendar"),
    },
    draftEmail: {
      subject: inboxItem.subject,
      original: "Landlord asks whether tomorrow at 10:30 works.",
      draft:
        "Hi, tomorrow at 10:30 works for me. Please let me know if you need anything prepared before the visit.",
    },
    bill: {
      amountLabel: `EUR ${carInvoice.amountEur.toFixed(2)}`,
      dueLabel: "Due tomorrow",
      expectedRangeLabel: `Expected EUR ${carInvoice.expectedRangeEur.min}-EUR ${carInvoice.expectedRangeEur.max}`,
    },
    ticket: {
      seatsLabel: `${ticketAlert.ticketCount} PSV seats`,
      priceLabel: `EUR ${ticketAlert.priceEachEur} each`,
      ruleLabel: `Alert only under EUR ${ticketAlert.budgetGuardrailEur}`,
    },
  };
}

export function getDefaultResolverWidgetPlan(
  reason = "Deterministic fallback plan.",
): ResolverWidgetPlan {
  return {
    summary:
      "COS.ai generated a safe evening resolver surface from calendar, recovery, nutrition, inbox, car, and PSV signals.",
    generatedBy: "deterministic-fallback",
    widgets: [
      {
        component: "TimelineRail",
        priority: 1,
        size: "wide",
        title: "Protect PSV and recovery",
        copy: "Move dinner earlier, lighten the workout, and keep kickoff protected.",
        reason: "Timeline anchors make the collision obvious from across the room.",
      },
      {
        component: "MealOptionShelf",
        priority: 2,
        size: "wide",
        title: "Choose a fast protein dinner",
        copy: "Pick a pantry meal that closes the 58g protein gap without colliding with kickoff.",
        reason: "Dinner is not planned and the macro gap is actionable now.",
      },
      {
        component: "WorkoutRecoveryCard",
        priority: 3,
        size: "medium",
        title: "Switch to lighter workout",
        copy: "Low recovery suggests a lighter 30-minute session instead of heavy strength.",
        reason: "Health data should guide wellness intensity without diagnosis.",
      },
      {
        component: "TicketGuardrailCard",
        priority: 4,
        size: "medium",
        title: "Arm PSV ticket watch",
        copy: "Two seats appeared under the EUR 75 rule. COS can alert, never buy.",
        reason: "The ticket rule is a clear bounded-autonomy example.",
      },
      {
        component: "EmailApprovalDiff",
        priority: 5,
        size: "medium",
        title: "Approve landlord draft",
        copy: "Prepare a reply for tomorrow at 10:30, but require explicit approval.",
        reason: "Email is consequential and must stay human-approved.",
      },
      {
        component: "BillReminderCard",
        priority: 6,
        size: "medium",
        title: "Snooze car invoice",
        copy: "Queue a reminder for the EUR 312.40 invoice; do not pay automatically.",
        reason: "The invoice is in range but still requires approval to spend money.",
      },
      {
        component: "FinalPlanCard",
        priority: 7,
        size: "hero",
        title: "Finalize tonight",
        copy: "Lock the safe final plan after all approvals and choices are visible.",
        reason,
      },
    ],
    auditNote:
      "Fallback plan used trusted COS widgets and took no irreversible action.",
  };
}

export function completeResolverWidgetPlan(
  plan: ResolverWidgetPlan,
): ResolverWidgetPlan {
  const fallback = getDefaultResolverWidgetPlan();
  const provided = new Map(
    plan.widgets.map((widget) => [widget.component, widget] as const),
  );

  return {
    ...plan,
    widgets: fallback.widgets
      .map((widget) => provided.get(widget.component) ?? widget)
      .sort((left, right) => left.priority - right.priority),
  };
}

export function getPlannerPrompt() {
  const feeds = getAllHouseholdFeeds();
  const rules = getUserRules().records;
  const fallback = getDefaultResolverWidgetPlan();

  return `You are COS.ai's Gemini widget planner for a live Generative UI hackathon demo.

Return only valid JSON matching the provided schema. You may choose order, titles, copy, sizes, and reasons for allowlisted widgets.

Hard rules:
- Use only these component names: ${resolverWidgetComponentValues.join(", ")}.
- Do not request raw HTML, raw CSS, arbitrary Tailwind, SVG, external APIs, purchases, emails, or calendar edits.
- Preserve human approval for tickets, email, bills, and calendar changes.
- Treat health data as wellness guidance only.
- Prefer a 2-minute demo flow: meal, lighter workout, ticket watch, email approval, bill snooze, final plan.

Fake household feeds:
${JSON.stringify(feeds, null, 2)}

User rules:
${JSON.stringify(rules, null, 2)}

Example fallback shape:
${JSON.stringify(fallback, null, 2)}
`;
}

export function isResolverComplete(decisions: CosResolverDecisionState) {
  return Boolean(
    decisions.selectedMealId &&
      decisions.workoutChoice === "lighter" &&
      decisions.ticketWatchArmed &&
      decisions.landlordEmailApproved &&
      decisions.carInvoiceSnoozed,
  );
}

export function finalPlanLines(
  decisions: CosResolverDecisionState,
  meals: MacroMealOption[],
) {
  const meal = meals.find((candidate) => candidate.id === decisions.selectedMealId);
  return [
    `Dinner: ${meal?.name ?? "not selected"}${meal ? ` (${meal.proteinGrams}g protein)` : ""}.`,
    "Workout: 30-minute lighter recovery session.",
    "PSV: kickoff at 20:00 stays protected.",
    decisions.ticketWatchArmed
      ? "Tickets: watch armed under EUR 75, no purchase made."
      : "Tickets: watch not armed.",
    decisions.landlordEmailApproved
      ? "Landlord: draft approved in demo state, no real email sent."
      : "Landlord: draft still waiting.",
    decisions.carInvoiceSnoozed
      ? "Car invoice: reminder queued for tomorrow, no payment made."
      : "Car invoice: not snoozed.",
  ];
}

export function initialResolverNotifications(
  preferences: CosUiPreferences,
): CosNotificationEvent[] {
  return [
    {
      id: "collision-detected",
      label: "Collision detected",
      detail: "Workout, dinner, recovery, PSV kickoff, inbox, bills, and tickets need one surface.",
      tone: "amber",
    },
    {
      id: "preferences-loaded",
      label: "UI adapted",
      detail: `Large text ${preferences.largeText ? "on" : "off"}, high contrast ${preferences.highContrast ? "on" : "off"}.`,
      tone: "cobalt",
    },
  ];
}
