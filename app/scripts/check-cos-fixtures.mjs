#!/usr/bin/env node
import { readFileSync } from "node:fs";

const scenarioUrl = new URL("../src/lib/cos/evening-scenario.json", import.meta.url);
const scenario = JSON.parse(readFileSync(scenarioUrl, "utf8"));

const requiredFeeds = [
  ["calendar", "COS Calendar Mock"],
  ["health", "Apple Health Import Mock"],
  ["macros", "Yazio Macro Snapshot Mock"],
  ["pantry", "Pantry Snapshot Mock"],
  ["inbox", "Inbox Provider Mock"],
  ["carLedger", "AutoCare Ledger Mock"],
  ["footballTickets", "PSV FanFeed Mock"],
  ["userRules", "User Rules Mock"],
  ["uiPreferences", "COS UI Preferences Mock"],
];

const errors = [];

function assert(condition, message) {
  if (!condition) {
    errors.push(message);
  }
}

for (const [key, source] of requiredFeeds) {
  const feed = scenario.feeds?.[key];
  assert(feed, `Missing feed: ${key}`);
  if (!feed) continue;

  assert(feed.source === source, `${key} source should be "${source}"`);
  assert(typeof feed.timestamp === "string" && feed.timestamp.length > 0, `${key} needs timestamp`);
  assert(
    typeof feed.confidence === "number" && feed.confidence >= 0 && feed.confidence <= 1,
    `${key} confidence must be 0..1`,
  );
  assert(Array.isArray(feed.records), `${key} records must be an array`);
  assert(feed.records?.length > 0, `${key} records must not be empty`);
}

const calendar = scenario.feeds?.calendar?.records ?? [];
const health = scenario.feeds?.health?.records?.[0];
const macros = scenario.feeds?.macros?.records?.[0];
const carInvoice = scenario.feeds?.carLedger?.records?.[0];
const ticketAlert = scenario.feeds?.footballTickets?.records?.[0];
const inboxItem = scenario.feeds?.inbox?.records?.[0];
const uiPrefs = scenario.feeds?.uiPreferences?.records?.[0];
const ruleText = JSON.stringify(scenario.feeds?.userRules?.records ?? []);

assert(calendar.some((event) => event.title === "PSV kickoff at 20:00"), "PSV kickoff event missing");
assert(calendar.some((event) => event.startTime?.includes("T19:00:00")), "19:00 workout event missing");
assert(health?.sleepDuration === "5h 52m", "Health sleep value must be 5h 52m");
assert(health?.restingHeartRateDeltaBpm === 8, "Health HR delta must be +8 bpm");
assert(health?.hrvTrend === "lower than usual", "Health HRV trend missing");
assert(macros?.proteinRemainingGrams === 58, "Protein remaining must be 58g");
assert(macros?.caloriesRemaining === 820, "Calories remaining must be 820");
assert(macros?.dinnerPlanned === false, "Dinner must be explicitly not planned");
assert(macros?.suggestedDinnerTime?.includes("T18:10:00"), "Suggested dinner time must be 18:10");
assert(
  Array.isArray(macros?.mealOptions) && macros.mealOptions.length >= 3,
  "Macro fixture must include at least 3 meal options",
);
assert(
  macros?.mealOptions?.some((meal) => meal.name === "Chicken pita bowl"),
  "Chicken pita bowl meal option missing",
);
assert(carInvoice?.amountEur === 312.4, "Car invoice amount must be EUR 312.40");
assert(carInvoice?.expectedRangeEur?.min === 250, "Car invoice expected range min must be EUR 250");
assert(carInvoice?.expectedRangeEur?.max === 350, "Car invoice expected range max must be EUR 350");
assert(ticketAlert?.priceEachEur === 72, "PSV ticket alert price must be EUR 72");
assert(ticketAlert?.budgetGuardrailEur === 75, "PSV ticket guardrail must be EUR 75");
assert(ticketAlert?.actionPolicy === "alert_only", "PSV ticket policy must be alert_only");
assert(inboxItem?.approvalRequired === true, "Landlord email must require approval");
assert(ruleText.includes("never buy automatically"), "Ticket rule text missing");
assert(ruleText.includes("never send without approval"), "Email rule text missing");
assert(ruleText.includes("Never diagnose"), "Health rule text missing");
assert(uiPrefs?.accentColor === "electric cobalt", "UI preference accent must be electric cobalt");
assert(uiPrefs?.contrast === "high", "UI preference contrast must be high");
assert(uiPrefs?.textSize === "large readable", "UI preference text size must be large readable");
assert(uiPrefs?.density === "relaxed", "UI preference density must be relaxed");
assert(Array.isArray(scenario.tonightSignals), "tonightSignals must be an array");
assert(scenario.tonightSignals?.length >= 6, "tonightSignals must contain at least 6 signals");
assert(
  scenario.tonightSignals?.some((signal) => signal.label === "Dinner not planned"),
  "Dinner not planned signal missing",
);

if (errors.length > 0) {
  console.error("COS fixture validation failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("COS fixture validation passed");
