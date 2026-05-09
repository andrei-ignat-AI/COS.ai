import eveningScenario from "./evening-scenario.json";

export type CosFeed<TRecord> = {
  source: string;
  timestamp: string;
  confidence: number;
  records: TRecord[];
};

export type FeedKey =
  | "calendar"
  | "health"
  | "macros"
  | "pantry"
  | "inbox"
  | "carLedger"
  | "footballTickets"
  | "userRules"
  | "uiPreferences";

export type TonightSignalTone = "cobalt" | "amber" | "emerald";
export type TonightSignalIcon =
  | "calendar"
  | "dumbbell"
  | "utensils"
  | "car"
  | "mail";

export type TonightSignal = {
  id: string;
  label: string;
  detail: string;
  source: string;
  tone: TonightSignalTone;
  icon: TonightSignalIcon;
};

export type CalendarRecord = {
  id: string;
  title: string;
  kind: "routine" | "match" | "household";
  startTime: string;
  durationMinutes: number;
  status: "pending" | "locked" | "needs_reply";
  summary: string;
};

export type HealthRecord = {
  id: string;
  kind: "wellness_trend";
  sleepDuration: string;
  restingHeartRateDeltaBpm: number;
  hrvTrend: string;
  recoveryLabel: "low" | "moderate" | "high";
  recommendation: string;
};

export type MacroRecord = {
  id: string;
  caloriesRemaining: number;
  proteinRemainingGrams: number;
  carbsAvailable: string;
  mealTimeBudgetMinutes: number;
  dinnerPlanned: boolean;
  suggestedDinnerTime: string;
  summary: string;
  mealOptions: MacroMealOption[];
};

export type MacroMealOption = {
  id: string;
  name: string;
  proteinGrams: number;
  calories: number;
  prepMinutes: number;
  ingredients: string[];
  fit: string;
};

export type PantryRecord = {
  id: string;
  name: string;
  category: "protein" | "vegetable" | "carb";
  available: boolean;
};

export type InboxRecord = {
  id: string;
  sender: string;
  subject: string;
  summary: string;
  requestedAction: string;
  approvalRequired: boolean;
  ruleId: string;
};

export type CarLedgerRecord = {
  id: string;
  title: string;
  amountEur: number;
  dueDate: string;
  expectedRangeEur: {
    min: number;
    max: number;
  };
  status: "due_tomorrow";
  ruleId: string;
};

export type FootballTicketRecord = {
  id: string;
  match: string;
  ticketCount: number;
  priceEachEur: number;
  budgetGuardrailEur: number;
  actionPolicy: "alert_only";
  summary: string;
  ruleId: string;
};

export type UserRuleRecord = {
  id: string;
  domain: "tickets" | "email" | "health" | "money" | "calendar";
  rule: string;
};

export type UiPreferenceRecord = {
  id: string;
  accentColor: "electric cobalt";
  contrast: "high";
  textSize: "large readable";
  density: "relaxed";
  favoriteTeamMode: "PSV";
};

type EveningScenario = {
  meta: {
    scenarioId: string;
    household: string;
    location: string;
    localTime: string;
    mode: string;
  };
  feeds: {
    calendar: CosFeed<CalendarRecord>;
    health: CosFeed<HealthRecord>;
    macros: CosFeed<MacroRecord>;
    pantry: CosFeed<PantryRecord>;
    inbox: CosFeed<InboxRecord>;
    carLedger: CosFeed<CarLedgerRecord>;
    footballTickets: CosFeed<FootballTicketRecord>;
    userRules: CosFeed<UserRuleRecord>;
    uiPreferences: CosFeed<UiPreferenceRecord>;
  };
  tonightSignals: TonightSignal[];
};

const scenario = eveningScenario as EveningScenario;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function getScenarioMeta() {
  return clone(scenario.meta);
}

export function getCalendarFeed() {
  return clone(scenario.feeds.calendar);
}

export function getHealthSnapshot() {
  return clone(scenario.feeds.health);
}

export function getMacroSnapshot() {
  return clone(scenario.feeds.macros);
}

export function getPantrySnapshot() {
  return clone(scenario.feeds.pantry);
}

export function getInboxItems() {
  return clone(scenario.feeds.inbox);
}

export function getCarLedger() {
  return clone(scenario.feeds.carLedger);
}

export function getFootballTicketAlerts() {
  return clone(scenario.feeds.footballTickets);
}

export function getUserRules() {
  return clone(scenario.feeds.userRules);
}

export function getUiPreferences() {
  return clone(scenario.feeds.uiPreferences);
}

export function getTonightSignals() {
  return clone(scenario.tonightSignals);
}

export function getVisibleSourceBadges() {
  return Object.values(scenario.feeds).map((feed) => feed.source);
}

export function getAllHouseholdFeeds() {
  return clone(scenario.feeds);
}

export function getHouseholdFeed(feedKey: FeedKey) {
  return clone(scenario.feeds[feedKey]);
}
