import { z } from "zod";
import type {
  CosSourceMeta,
  CosUiPreferences,
  CosWidgetTone,
} from "./dashboard-model";
import type { CosNotificationEvent } from "./resolver-model";

export type PersonaId = "ignat" | "george" | "marta";
export type PersonaStage = "briefing" | "stockOverview" | "care";

export type PersonaCardModel = {
  id: PersonaId;
  name: string;
  role: string;
  summary: string;
  route: string;
  cta: string;
  tone: CosWidgetTone;
  highlights: string[];
  sources: CosSourceMeta[];
  preferences: CosUiPreferences;
};

export type GeorgeStockSymbol = "ASML" | "NVDA" | "ADYEN";

export type GeorgeStockPoint = {
  day: string;
  ASML: number;
  NVDA: number;
  ADYEN: number;
};

export type GeorgeStock = {
  symbol: GeorgeStockSymbol;
  name: string;
  weeklyChangePercent: number;
  priceEur: number;
  reason: string;
  exposure: string;
};

export type GeorgeDataModel = {
  meta: {
    brand: string;
    subtitle: string;
    mode: string;
    location: string;
    time: string;
    sourceCode: string;
  };
  profile: PersonaCardModel;
  market: {
    source: CosSourceMeta;
    headline: string;
    indices: Array<{ label: string; value: string; tone: CosWidgetTone }>;
    stocks: GeorgeStock[];
    weeklySeries: GeorgeStockPoint[];
  };
  portfolio: {
    source: CosSourceMeta;
    valueLabel: string;
    dayChangeLabel: string;
    riskLabel: string;
    exposure: Array<{ sector: string; percent: number; tone: CosWidgetTone }>;
  };
  news: {
    source: CosSourceMeta;
    items: Array<{ id: string; title: string; region: string; impact: string }>;
  };
  inbox: {
    source: CosSourceMeta;
    items: Array<{ id: string; sender: string; subject: string; action: string }>;
  };
  rules: string[];
  preferences: CosUiPreferences;
};

export type MartaDataModel = {
  meta: GeorgeDataModel["meta"];
  profile: PersonaCardModel;
  reminders: {
    source: CosSourceMeta;
    items: Array<{ id: string; time: string; title: string; detail: string }>;
  };
  medication: {
    source: CosSourceMeta;
    items: Array<{ id: string; label: string; status: "due" | "done" }>;
  };
  family: {
    source: CosSourceMeta;
    messages: Array<{ id: string; sender: string; message: string; action: string }>;
  };
  groceries: {
    source: CosSourceMeta;
    items: string[];
  };
  rules: string[];
  preferences: CosUiPreferences;
};

export const personaWidgetComponentValues = [
  "MarketPulseCard",
  "WorldNewsBrief",
  "PortfolioRiskCard",
  "FinanceInboxCard",
  "StockOverviewPrompt",
  "TopStockChartPanel",
  "WeeklyPerformanceBars",
  "StockInsightTiles",
  "PortfolioExposureCard",
  "FinanceActionGuardrails",
  "LargeReminderRail",
  "MedicationChecklist",
  "FamilyMessageCard",
  "AppointmentCard",
  "GroceryActionCard",
] as const;

export const personaWidgetPlanSchema = z.object({
  summary: z.string().min(12).max(240),
  generatedBy: z.string().min(3).max(100),
  widgets: z
    .array(
      z.object({
        component: z.enum(personaWidgetComponentValues),
        priority: z.number().int().min(1).max(12),
        size: z.enum(["compact", "medium", "wide", "hero"]),
        title: z.string().min(3).max(90),
        copy: z.string().min(8).max(240),
        reason: z.string().min(8).max(240),
      }),
    )
    .min(4)
    .max(8),
  auditNote: z.string().min(8).max(240),
});

export type PersonaWidgetPlan = z.infer<typeof personaWidgetPlanSchema>;
export type PersonaWidget = PersonaWidgetPlan["widgets"][number];

export type PersonaPlanApiResponse = {
  ok: boolean;
  source: "gemini" | "fallback";
  model: string;
  reason?: string;
  plan: PersonaWidgetPlan;
};

function source(
  sourceName: string,
  confidence: number,
  timestamp = "2026-05-09T08:15:00+02:00",
): CosSourceMeta {
  return { source: sourceName, confidence, timestamp };
}

export function getPersonaCards(): PersonaCardModel[] {
  return [
    {
      id: "ignat",
      name: "Ignat",
      role: "PSV evening resolver",
      summary: "Protein gap, workout recovery, tickets, landlord email, and car bill.",
      route: "/evening",
      cta: "Open evening resolver",
      tone: "nutrition",
      highlights: ["58g protein behind", "PSV at 20:00", "approval-gated email"],
      sources: [
        source("Yazio Macro Snapshot Mock", 0.96),
        source("Apple Health Import Mock", 0.93),
        source("PSV FanFeed Mock", 0.89),
      ],
      preferences: {
        accent: "cobalt",
        largeText: true,
        highContrast: false,
        relaxedDensity: true,
        focusMode: false,
        favoriteTeamMode: "PSV",
      },
    },
    {
      id: "george",
      name: "George",
      role: "Finance and world news",
      summary: "Market movers, portfolio exposure, daily global news, and inbox actions.",
      route: "/george",
      cta: "Open market command",
      tone: "finance",
      highlights: ["ASML +7.8%", "portfolio risk medium", "2 finance replies"],
      sources: [
        source("Market Data Mock", 0.94, "2026-05-09T08:12:00+02:00"),
        source("Portfolio Mock", 0.97, "2026-05-09T08:13:00+02:00"),
        source("World News Mock", 0.9, "2026-05-09T08:10:00+02:00"),
      ],
      preferences: {
        accent: "emerald",
        largeText: false,
        highContrast: false,
        relaxedDensity: false,
        focusMode: false,
        favoriteTeamMode: "markets",
      },
    },
    {
      id: "marta",
      name: "Marta",
      role: "Large-text household care",
      summary: "Medication reminders, family messages, appointments, and groceries.",
      route: "/marta",
      cta: "Open care overview",
      tone: "inbox",
      highlights: ["large text", "medication due", "family check-in"],
      sources: [
        source("Care Schedule Mock", 0.96, "2026-05-09T09:00:00+02:00"),
        source("Medication Reminder Mock", 0.98, "2026-05-09T09:00:00+02:00"),
        source("Family Inbox Mock", 0.93, "2026-05-09T08:58:00+02:00"),
      ],
      preferences: {
        accent: "amber",
        largeText: true,
        highContrast: false,
        relaxedDensity: true,
        focusMode: false,
        favoriteTeamMode: "family",
      },
    },
  ];
}

export function getGeorgeDataModel(): GeorgeDataModel {
  const profile = getPersonaCards().find((card) => card.id === "george");
  if (!profile) throw new Error("George persona missing.");

  return {
    meta: {
      brand: "COS.ai",
      subtitle: "Chief Operating System",
      mode: "George Market Command",
      location: "Eindhoven",
      time: "08:15",
      sourceCode: "SENS-02",
    },
    profile,
    market: {
      source: source("Market Data Mock", 0.94, "2026-05-09T08:12:00+02:00"),
      headline:
        "European semiconductors lead the week while AI infrastructure stays bid.",
      indices: [
        { label: "AEX", value: "+1.2%", tone: "emerald" },
        { label: "NASDAQ futures", value: "+0.8%", tone: "emerald" },
        { label: "EUR/USD", value: "1.09", tone: "neutral" },
      ],
      stocks: [
        {
          symbol: "ASML",
          name: "ASML Holding",
          weeklyChangePercent: 7.8,
          priceEur: 918.4,
          reason: "Orders rebound and EU chip headlines improved sentiment.",
          exposure: "core holding",
        },
        {
          symbol: "NVDA",
          name: "NVIDIA",
          weeklyChangePercent: 6.4,
          priceEur: 1096.2,
          reason: "AI server demand remains the strongest portfolio theme.",
          exposure: "high beta",
        },
        {
          symbol: "ADYEN",
          name: "Adyen",
          weeklyChangePercent: 5.1,
          priceEur: 1478.8,
          reason: "Payments margin update reduced downside risk.",
          exposure: "watchlist",
        },
      ],
      weeklySeries: [
        { day: "Mon", ASML: 100, NVDA: 100, ADYEN: 100 },
        { day: "Tue", ASML: 102.1, NVDA: 101.7, ADYEN: 101.2 },
        { day: "Wed", ASML: 103.6, NVDA: 103.9, ADYEN: 101.8 },
        { day: "Thu", ASML: 105.9, NVDA: 104.8, ADYEN: 103.4 },
        { day: "Fri", ASML: 107.8, NVDA: 106.4, ADYEN: 105.1 },
      ],
    },
    portfolio: {
      source: source("Portfolio Mock", 0.97, "2026-05-09T08:13:00+02:00"),
      valueLabel: "EUR 184,260",
      dayChangeLabel: "+1.6%",
      riskLabel: "Medium-high tech concentration",
      exposure: [
        { sector: "Semiconductors", percent: 38, tone: "finance" },
        { sector: "AI infrastructure", percent: 24, tone: "emerald" },
        { sector: "Payments", percent: 16, tone: "inbox" },
        { sector: "Cash", percent: 22, tone: "neutral" },
      ],
    },
    news: {
      source: source("World News Mock", 0.9, "2026-05-09T08:10:00+02:00"),
      items: [
        {
          id: "news-eu-chips",
          title: "EU chip subsidy vote expected Monday",
          region: "Europe",
          impact: "Potential tailwind for ASML suppliers.",
        },
        {
          id: "news-fed",
          title: "US yields ease after softer services print",
          region: "US",
          impact: "Growth stocks get a risk-on morning.",
        },
        {
          id: "news-energy",
          title: "Energy prices steady after shipping update",
          region: "Global",
          impact: "No immediate pressure on inflation basket.",
        },
      ],
    },
    inbox: {
      source: source("Finance Inbox Mock", 0.92, "2026-05-09T08:14:00+02:00"),
      items: [
        {
          id: "mail-advisor",
          sender: "Portfolio advisor",
          subject: "Rebalance after ASML move?",
          action: "Draft a cautious reply asking for downside scenario first.",
        },
        {
          id: "mail-tax",
          sender: "Tax office",
          subject: "Dividend statement received",
          action: "Summarize and queue for weekend review.",
        },
      ],
    },
    rules: [
      "Never place trades automatically.",
      "Draft finance emails, never send without approval.",
      "Flag concentration risk above 35%.",
      "Use fake market data in demo mode only.",
    ],
    preferences: profile.preferences,
  };
}

export function getMartaDataModel(): MartaDataModel {
  const profile = getPersonaCards().find((card) => card.id === "marta");
  if (!profile) throw new Error("Marta persona missing.");

  return {
    meta: {
      brand: "COS.ai",
      subtitle: "Chief Operating System",
      mode: "Marta Care Overview",
      location: "Eindhoven",
      time: "09:00",
      sourceCode: "SENS-03",
    },
    profile,
    reminders: {
      source: source("Care Schedule Mock", 0.96, "2026-05-09T09:00:00+02:00"),
      items: [
        {
          id: "appt-physio",
          time: "11:30",
          title: "Physio appointment",
          detail: "Taxi pickup should be ready by 11:05.",
        },
        {
          id: "call-anna",
          time: "16:00",
          title: "Call Anna",
          detail: "Family check-in after groceries arrive.",
        },
      ],
    },
    medication: {
      source: source(
        "Medication Reminder Mock",
        0.98,
        "2026-05-09T09:00:00+02:00",
      ),
      items: [
        { id: "med-morning", label: "Morning tablet with breakfast", status: "due" },
        { id: "med-vitamin", label: "Vitamin D", status: "done" },
      ],
    },
    family: {
      source: source("Family Inbox Mock", 0.93, "2026-05-09T08:58:00+02:00"),
      messages: [
        {
          id: "family-anna",
          sender: "Anna",
          message: "I can drop by after 18:00 if you need help.",
          action: "Reply with thanks and ask about groceries.",
        },
      ],
    },
    groceries: {
      source: source("Grocery Mock", 0.9, "2026-05-09T08:55:00+02:00"),
      items: ["milk", "bananas", "soup", "wholegrain bread"],
    },
    rules: [
      "Use large readable text.",
      "Ask before sending family messages.",
      "Medication reminders are informational, not medical advice.",
    ],
    preferences: profile.preferences,
  };
}

export function getPersonaNotifications(personaId: PersonaId): CosNotificationEvent[] {
  if (personaId === "george") {
    return [
      {
        id: "george-market-ready",
        label: "Market briefing ready",
        detail: "Market, portfolio, world news, and finance inbox feeds are loaded.",
        tone: "finance",
      },
      {
        id: "george-trade-gate",
        label: "Trade gate active",
        detail: "COS can suggest actions, but never trades automatically.",
        tone: "emerald",
      },
    ];
  }

  if (personaId === "marta") {
    return [
      {
        id: "marta-large-text",
        label: "Large text enabled",
        detail: "The surface is tuned for room-distance readability.",
        tone: "amber",
      },
      {
        id: "marta-care-ready",
        label: "Care overview ready",
        detail: "Medication, family, appointment, and grocery feeds are loaded.",
        tone: "inbox",
      },
    ];
  }

  return [];
}

function fallbackWidgets(personaId: PersonaId, stage: PersonaStage) {
  if (personaId === "george" && stage === "stockOverview") {
    return [
      "TopStockChartPanel",
      "WeeklyPerformanceBars",
      "StockInsightTiles",
      "PortfolioExposureCard",
      "FinanceActionGuardrails",
    ] as const;
  }

  if (personaId === "george") {
    return [
      "MarketPulseCard",
      "WorldNewsBrief",
      "PortfolioRiskCard",
      "FinanceInboxCard",
      "StockOverviewPrompt",
    ] as const;
  }

  return [
    "LargeReminderRail",
    "MedicationChecklist",
    "FamilyMessageCard",
    "AppointmentCard",
    "GroceryActionCard",
  ] as const;
}

export function getDefaultPersonaWidgetPlan(
  personaId: PersonaId,
  stage: PersonaStage,
  reason = "Deterministic persona fallback plan.",
): PersonaWidgetPlan {
  const widgets = fallbackWidgets(personaId, stage);

  const copy: Record<(typeof personaWidgetComponentValues)[number], string> = {
    MarketPulseCard: "Show George the market regime before asking for deeper analysis.",
    WorldNewsBrief: "Connect global headlines to sectors George follows.",
    PortfolioRiskCard: "Surface concentration risk before any action suggestion.",
    FinanceInboxCard: "Draft finance replies without sending anything.",
    StockOverviewPrompt: "Ask George if he wants the deeper top-three stock overview.",
    TopStockChartPanel: "Compare ASML, NVDA, and ADYEN over the last fake trading week.",
    WeeklyPerformanceBars: "Make the top-three performance ranking readable instantly.",
    StockInsightTiles: "Explain why each top mover matters to George.",
    PortfolioExposureCard: "Show how the movers affect his portfolio exposure.",
    FinanceActionGuardrails: "Offer approval-gated next actions without trading.",
    LargeReminderRail: "Show Marta today's schedule in large readable cards.",
    MedicationChecklist: "Make due medication reminders obvious and calm.",
    FamilyMessageCard: "Prepare family replies without sending automatically.",
    AppointmentCard: "Highlight transport timing for appointments.",
    GroceryActionCard: "Summarize groceries and home tasks in large text.",
  };

  return {
    summary:
      personaId === "george"
        ? stage === "stockOverview"
          ? "COS.ai generated a chart-heavy stock overview for George's top weekly movers."
          : "COS.ai generated a finance and world-news briefing for George."
        : "COS.ai generated a large-text household care overview for Marta.",
    generatedBy: "deterministic-fallback",
    widgets: widgets.map((component, index) => ({
      component,
      priority: index + 1,
      size: index === 0 ? "hero" : index < 3 ? "wide" : "medium",
      title: component.replace(/([A-Z])/g, " $1").trim(),
      copy: copy[component],
      reason,
    })),
    auditNote:
      "Fallback plan used trusted COS.ai persona widgets and took no external action.",
  };
}

export function completePersonaWidgetPlan(
  plan: PersonaWidgetPlan,
  personaId: PersonaId,
  stage: PersonaStage,
): PersonaWidgetPlan {
  const fallback = getDefaultPersonaWidgetPlan(personaId, stage);
  const allowed = new Set(fallback.widgets.map((widget) => widget.component));
  const provided = new Map(
    plan.widgets
      .filter((widget) => allowed.has(widget.component))
      .map((widget) => [widget.component, widget] as const),
  );

  return {
    ...plan,
    widgets: fallback.widgets
      .map((widget) => provided.get(widget.component) ?? widget)
      .sort((left, right) => left.priority - right.priority),
  };
}

export function getPersonaPlannerPrompt(
  personaId: Exclude<PersonaId, "ignat">,
  stage: PersonaStage,
) {
  const data =
    personaId === "george" ? getGeorgeDataModel() : getMartaDataModel();
  const fallback = getDefaultPersonaWidgetPlan(personaId, stage);

  return `You are COS.ai's Gemini widget planner for a Generative UI hackathon demo.

Return only valid JSON matching the provided schema. You may choose order, title, copy, size, priority, and reason for allowlisted widgets.

Hard rules:
- Use only these component names: ${fallback.widgets.map((widget) => widget.component).join(", ")}.
- Do not request raw HTML, raw CSS, arbitrary Tailwind, SVG, external APIs, trades, purchases, emails, calendar edits, or medical decisions.
- Preserve human approval for finance, email, health, medication, grocery, and family-message actions.
- Keep the UI fast, direct, and visibly different for this person.
- If George is in briefing stage, include StockOverviewPrompt and ask whether he wants the top 3 stocks overview.
- If George is in stockOverview stage, prioritize charts and insight widgets.

Persona data:
${JSON.stringify(data, null, 2)}

Example fallback shape:
${JSON.stringify(fallback, null, 2)}
`;
}
