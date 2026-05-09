# COS.ai Action Chunks

Last updated: 2026-05-09.

This file decomposes the action plan into executable chunks. Execute exactly one chunk at a time. Do not one-shot prompt across chunks.

Source action plan: `/Users/_iggnat_/Documents/TUe/Year 4/Q1/Human and Ethical Aspects of AI/ETHICS_NOTES/Action Plan.md`.

Source UI design plan: `/Users/_iggnat_/Documents/TUe/Year 4/Q1/Human and Ethical Aspects of AI/ETHICS_NOTES/UI Design Information.md`.

Primary technical path:

```text
DESIGN.md + COS Ambient Glass -> Next.js/React wall shell
-> deterministic fake tools -> trusted widget catalog -> deterministic golden resolver
-> A2UI/CopilotKit generated surface -> Gemini structured planning
-> Playwright/demo path verification -> local deployment/submission gate
```

## Global Constraints

- Use the existing repo and environment. Do not replace the stack.
- Main implementation lives in `app/`.
- Use `tools/mcp-app/` only if a later chunk explicitly chooses MCP Apps; initial action plan says cut MCP Apps for this slice.
- Use local deterministic fake data. No external APIs for the golden path.
- Gemini can improve/regenerate the UI only after deterministic flow works.
- Follow `DESIGN.md` and `docs/agent/UI-DESIGN-SYSTEM.md` for all UI work.
- Build a trusted widget catalog. Do not let Gemini emit HTML, CSS, SVG, raw Tailwind classes, or arbitrary React components.
- Use installed UI stack first: Tailwind, local UI primitives, Radix pieces, Recharts, and Lucide.
- Do not install Motion/Magic UI/Tremor, set up Stitch MCP, or choose cloud deployment without user approval.
- Use Playwright/browser verification after meaningful UI chunks.
- Every substantial chunk needs focused verification, docs/code notes, and a git commit.
- Ask before changing product scope or introducing new paid APIs.

## Design And QA Overlay For Every UI Chunk

Before UI implementation:

```text
read DESIGN.md
read docs/agent/UI-DESIGN-SYSTEM.md
```

Every user-facing screen should satisfy:

- reads as a premium wall-mounted household OS, not a chatbot;
- large text is legible from wall/tablet distance;
- action buttons are obvious and large;
- source badges and rule pills are visible;
- audit trail is treated as product UI;
- large text / relaxed density mode does not break layout;
- no text overlaps or clipping;
- no irreversible-looking action happens without approval.

## Chunk 1: Brand And Mission Shell

Product goal:

Make the app instantly understandable before any agent runs.

Build outcome:

A living-room wall interface branded as **COS.ai** / **Chief Operating System**.

Required screen content:

```text
COS.ai
Chief Operating System

Tonight
- PSV kickoff at 20:00
- Workout routine pending
- Protein target behind
- Car invoice due tomorrow
- Landlord email waiting
```

Technical meaning:

- Replace or hide the scaffold-first experience on the root page.
- Build a wall-tablet shell with ambient OS layout.
- Establish `COS Ambient Glass` tokens: dark background, cobalt primary, amber warning/highlight, emerald approved/success, strong readable text, glass surfaces, sharpened high-contrast variant.
- Use root `DESIGN.md` as the concise style charter.
- Build the first screen as a stunning deterministic static state before any agent/A2UI work.
- Prefer route/components under `app/src/app/` and `app/src/components/`.
- Create a `docs/code/` note for the shell.
- No chat input as primary interface.
- Use existing Tailwind/React patterns.

Definition of done:

Someone walking past the screen understands this is a home operating layer, not a chat app.

Focused verification:

- Run app locally.
- Browser/Playwright visual check of the root screen.
- Check wall/tablet readability and absence of chat-first layout.
- Build only if structural changes are non-trivial.

## Chunk 2: Fake Household Data World

Product goal:

Give the demo a believable deterministic universe.

Build outcome:

Seeded fake feeds with creative, complex data.

Feeds:

```text
Calendar
Health
Macros
Pantry
Inbox
Car bills
Football/tickets
User rules
UI preferences
```

Technical meaning:

- Add local fixture/tool module in the main app or agent path.
- Expose deterministic functions such as `getCalendarFeed`, `getHealthSnapshot`, `getMacroSnapshot`, `getPantrySnapshot`, `getInboxItems`, `getCarLedger`, `getFootballTicketAlerts`, `getUserRules`, and `getUiPreferences`.
- Every result includes `source`, `timestamp`, `confidence`, and `records`.
- No randomness that can break the demo.
- Data should be emotionally real: official-sounding mock source names, timestamps, confidence, provenance labels, and audit-friendly IDs.
- Consider JSON fixtures if easier to reason about after compaction.

Definition of done:

The same fake scenario loads every time. No external API. At least one event exists from each domain.

Focused verification:

- Unit-like smoke check or console-visible fixture inspection.
- Update `docs/code/` with data shape and source names.

## Chunk 3: Idle Dashboard With Adaptive Widgets

Product goal:

Show COS.ai is always-on without looking noisy.

Build outcome:

Idle mode with widgets that can rearrange.

Suggested widgets:

```text
Today Summary
Health Snapshot
Macro Ring
Routine Strip
Upcoming Match
Inbox Approval
Bill Reminder
Rule Status
```

Technical meaning:

- Build reusable React widgets backed by the fake data world.
- Start trusted catalog with `AmbientWidgetGrid`, `SignalTile`, `HealthTrendTile`, `MacroWheel`, `TimelineRail`, and `PreferenceDock`.
- Add source badges and confidence labels.
- Add UI preference state for color, text size, contrast, and density.
- Preferences visibly affect typography, spacing, card size, and layout.
- High contrast reduces transparency and sharpens borders. Large text changes grid density, not just font size.
- Keep widget props serializable so they can later become A2UI-compatible.

Definition of done:

The idle dashboard has visual richness: rings, timelines, colored status cards, pill labels, source badges, and accessibility controls.

Focused verification:

- Browser/Playwright check at desktop/tablet-like viewport.
- Confirm preferences visibly change layout.
- Confirm no clipping/overlap in large text and relaxed density.
- Add/update `docs/code/` notes for widgets.

## Chunk 4: Moment Collision Trigger

Status: implemented on 2026-05-09 as part of the combined Chunk 4/5/Gemini pass.

Product goal:

Create the proactive agent feeling.

Build outcome:

A visible system event:

```text
COS.ai detected an Evening Collision.
```

Technical meaning:

- Add a demo trigger button/control: `Simulate evening collision`.
- Gather fake feeds and compute a multi-domain collision summary.
- This should be system-proactive, not a user chat query.
- Store collision state so the UI can transition from idle dashboard to resolver entry.
- The transition from calm idle OS to dramatic resolver prompt is a core visual moment.
- Collision UI should use `MomentCanvas`/alert styling, not a modal that looks like a SaaS form.

Definition of done:

The app transitions from passive dashboard to active generated-surface prompt.

Focused verification:

- Manual/browser check: click trigger, see collision state and call-to-action.

## Chunk 5: Deterministic Golden-Path Resolver

Status: implemented on 2026-05-09 as part of the combined Chunk 4/5/Gemini pass.

Product goal:

Guarantee the demo works before Gemini is involved.

Build outcome:

A hardcoded but dynamic **Evening Resolver** screen.

Cards:

```text
Timeline
Meal Macro Card
Workout Recovery Card
Ticket Guardrail Card
Email Approval Card
Car Bill Card
Final Plan Preview
Audit Trail
```

Technical meaning:

- Build deterministic state machine in React for the whole demo loop.
- Build resolver as trusted components: `MomentCanvas`, `TimelineRail`, `MealOptionShelf`, `WorkoutRecoveryCard`, `TicketGuardrailCard`, `EmailApprovalDiff`, `BillReminderCard`, `PlanPreview`, `AuditTrailRibbon`.
- User can choose meal, choose workout intensity, arm ticket alert, approve fake email, snooze car bill, and finalize plan.
- Every click updates visible UI and audit trail.
- This is the fallback if Gemini fails.
- Macro wheel should visibly update after meal selection.
- Timeline should visibly update after meal/workout decisions.

Definition of done:

Presenter can click through the full demo without any model call.

Focused verification:

- Browser walkthrough.
- Prefer Playwright/DOM audit if selectors are stable.
- Confirm exact click path works without typing.
- Confirm generated-looking resolver is not dependent on model calls.
- Commit this as a major checkpoint.

## Chunk 6: Approval Flows

Status: partially implemented. The golden path now has explicit local approval states for landlord email, ticket watch, car invoice snooze, and final plan receipts. Full edit/reject variants remain optional.

Product goal:

Make COS.ai feel trustworthy and agentic.

Build outcome:

Consequential actions require visible approval.

Approval examples:

```text
Send landlord email
Arm ticket watcher
Queue car bill reminder
Move workout slot
Save dinner plan
```

Technical meaning:

- Add approval tray and approval cards.
- Each action exposes: what will happen, why COS.ai recommends it, which rule applies, approve/edit/reject, audit receipt.
- Fake irreversible actions must be demo-mode only.
- Add `RulePill`/`AuditRibbon` style primitives if not already built.
- Approval states should use visible color + text/icon state, not color alone.
- Email approval should show before/after diff or draft preview.

Definition of done:

No consequential action happens invisibly. Approval produces a visible receipt.

Focused verification:

- Manual/browser walkthrough for approve/edit/reject states.
- Confirm health/email/money rules are visible.

## Chunk 7: Generated UI Surface Through A2UI

Status: partially implemented through `POST /api/cos/widget-plan`. Gemini can now plan trusted widget composition/order/copy when an API key is configured. Direct A2UI message generation remains a later optional layer.

Product goal:

Turn the deterministic resolver into real Generative UI.

Build outcome:

Gemini receives fake state and generates a structured UI plan using the trusted component catalog.

Technical meaning:

- Use Gemini as a surface planner, not renderer.
- Model output may choose components, priority, layout size/weight, copy, visual emphasis, and actions.
- Model output may not emit arbitrary HTML, CSS, SVG, or code.
- Model output may use only the safe layout levers in `UI-DESIGN-SYSTEM.md`.
- Validate structured output. Fall back to golden path on failure.
- React owns rendering through trusted components.
- If A2UI direct integration is awkward, use a constrained intermediate `UiPlan` first, then map to trusted renderers/A2UI later.

Definition of done:

Generated surface can choose which cards appear, their size, priority, and layout based on the moment.

Focused verification:

- Model output schema validation.
- A2UI validation where A2UI messages are produced.
- Browser check of generated output.

## Chunk 8: Dynamic Layout Personalization

Product goal:

Exploit Generative UI beyond different text in the same cards.

Build outcome:

User changes preferences and COS.ai regenerates the interface shape.

Preference controls:

```text
Favorite color
Text size
Contrast
Card density
Focus mode
```

Examples:

```text
Large text mode:
- fewer cards per row
- bigger action buttons
- longer timeline
- more spacing

Focus mode:
- only one decision at a time
- approval tray pinned
- non-urgent widgets dimmed

PSV mode:
- match card becomes visually prominent
- accent colors shift
- kickoff countdown enlarges
```

Technical meaning:

- Preferences must affect layout tokens, classes, and card prioritization.
- Generated UI planning should receive preferences and honor them.
- Deterministic fallback should also honor preferences.
- Favorite color changes accents. Text size changes grid/card layout. High contrast changes opacity/borders. Focus mode collapses non-urgent widgets. PSV mode emphasizes match context.

Definition of done:

Judges can see the interface adapt to the person, not just the task.

Focused verification:

- Browser check before/after preference changes.
- Run the demo path in large text + relaxed density.
- Check mobile/tablet and desktop if time allows.

## Chunk 9: Gemini Brain Pass

Product goal:

Add intelligence after the working UI exists.

Build outcome:

Agent reads fake feeds, calls fake tools, then produces the resolver.

Agent behavior:

```text
Observe signals
Detect conflicts
Call fake tools
Rank urgency
Generate Moment Resolver
Wait for user action
Update UI after each event
```

Technical meaning:

- Use Gemini 2.5 Flash for structured reasoning and UI planning.
- Use fake tools as the tool layer.
- Keep the agent bounded.
- Never let the model own final rendering or execute real irreversible actions.
- Validate output and fall back to deterministic golden path.
- At least one user interaction should trigger a Gemini update/regeneration.
- The agent is not a designer or coder. It is a surface planner over trusted components.

Definition of done:

At least one generated UI appears from Gemini. At least one interaction causes Gemini to update it.

Focused verification:

- Works with `GEMINI_API_KEY`/`GOOGLE_API_KEY`.
- Logs/output show tool calls or structured planning.
- Demo still works without Gemini via fallback.

## Chunk 10: Final Plan And Audit Trail

Product goal:

End with a satisfying artifact.

Build outcome:

Final evening plan card plus action receipts.

Final output:

```text
Tonight's Plan
18:10 Dinner: chicken pita bowl, +54g protein
18:40 Workout: 30-min lighter strength
19:20 Reset
20:00 PSV kickoff

Approved:
- Landlord reply prepared/sent in demo mode
- Ticket watch armed under EUR 75
- Car invoice reminder snoozed to 09:00

Not done:
- No ticket purchase
- No real payment
- No medical advice
```

Technical meaning:

- Build final summary screen from accumulated resolver state and audit receipts.
- The audit trail is product UI, not debugging chrome.
- Include actions taken, actions withheld, and rule-based reasons.
- Final plan must preserve trust boundaries: no ticket purchase, no real payment, no medical advice.

Definition of done:

Audience sees COS.ai resolved a real-life collision and kept boundaries visible.

Focused verification:

- Full demo path from idle to final plan.
- Confirm final state reflects chosen actions.

## Chunk 11: Demo Polish

Product goal:

Make the two-minute path reliable and legible.

Build outcome:

Transitions, copy, no-typing path, rehearsed demo.

Technical meaning:

- Add small transitions only where they clarify state changes.
- Tighten copy.
- Ensure buttons and text do not overflow.
- Remove dead controls and unfinished routes from the visible demo path.
- Prepare a presenter path that requires no typing.
- Use Playwright as the demo guardian for the exact click path.
- Treat production build as a deployment confidence gate.

Definition of done:

The two-minute script can be rehearsed repeatedly without failures.

Focused verification:

- Full browser walkthrough.
- Playwright DOM/ARIA audit.
- Production build.

## Chunk 12: Local Deployment And Submission Gate

Product goal:

Make the demo runnable under hackathon conditions.

Build outcome:

A reliable local presentation setup plus a clear submission package.

Technical meaning:

- Default deployment is local laptop, not cloud.
- Use `npm run dev` for live demo if it is stable; use `npm run build` as confidence gate.
- If a public URL is required, ask before choosing between local tunnel, hosted Next UI + hosted agent backend, or simplified static/demo-only path.
- Prepare project name, one-sentence pitch, short description, protocols used, and team roles.
- Prepare a short demo script based on `PROJECT-SPECIFICS.md`.

Definition of done:

The demo can be launched, clicked through, and explained without typing or external service dependency except Gemini if used.

Focused verification:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build`
- local dev server starts cleanly;
- full browser walkthrough passes;
- submission materials are ready.

## Component Catalog Strategy

Core components from the action plan:

```text
MomentCanvas
AmbientWidgetGrid
SignalTile
TimelineRail
DecisionCard
ApprovalCard
RulePill
HealthTrendTile
MacroWheel
MealOptionShelf
TicketGuardrail
EmailApprovalDiff
BillReminderCard
PlanPreview
AuditRibbon
PreferencePanel
```

UI design source names:

```text
AuditTrailRibbon = same role as AuditRibbon
PreferenceDock = same role as PreferencePanel
TicketGuardrailCard = domain-specific card
WorkoutRecoveryCard = domain-specific card
```

The model may decide:

```text
which components appear
priority
layout size
card title
card explanation
available actions
visual emphasis
```

The frontend owns:

```text
styling
motion
accessibility
responsive layout
color palette
icons
validation
button behavior
```

## Build Order Checklist

```text
[1] Brand shell
    COS.ai wall tablet, idle dashboard, visual identity

[2] Fake world
    household profile, rules, events, health, macros, inbox, car, PSV

[3] Idle widgets
    rich cards, colorful layout, source badges, accessibility controls

[4] Collision trigger
    proactive "Evening Collision detected" moment

[5] Golden resolver
    deterministic timeline + cards + interactions

[6] Approval tray
    email, tickets, bill, schedule changes with audit receipts

[7] A2UI generation
    Gemini produces structured UI plan from fake feeds

[8] Layout personalization
    color, text size, contrast, density affect generated surface

[9] Gemini brain pass
    agent reads fake feeds, calls fake tools, updates UI

[10] Final plan
     summary + actions taken + actions withheld + audit trail

[11] Demo polish
     transitions, copy, no typing, rehearse the two-minute path

[12] Local deployment/submission gate
     local launch, production build, demo script, submission fields
```
