# COS.ai Action Chunks

Last updated: 2026-05-09.

This file decomposes the action plan into executable chunks. Execute exactly one chunk at a time. Do not one-shot prompt across chunks.

Source action plan: `/Users/_iggnat_/Documents/TUe/Year 4/Q1/Human and Ethical Aspects of AI/ETHICS_NOTES/Action Plan.md`.

Primary technical path:

```text
Next.js/React shell -> deterministic fake tools -> deterministic golden resolver
-> A2UI/CopilotKit generated surface -> Gemini structured planning
-> browser verification -> demo polish
```

## Global Constraints

- Use the existing repo and environment. Do not replace the stack.
- Main implementation lives in `app/`.
- Use `tools/mcp-app/` only if a later chunk explicitly chooses MCP Apps; initial action plan says cut MCP Apps for this slice.
- Use local deterministic fake data. No external APIs for the golden path.
- Gemini can improve/regenerate the UI only after deterministic flow works.
- Every substantial chunk needs focused verification, docs/code notes, and a git commit.
- Ask before changing product scope or introducing new paid APIs.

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
- Prefer route/components under `app/src/app/` and `app/src/components/`.
- Create a `docs/code/` note for the shell.
- No chat input as primary interface.
- Use existing Tailwind/React patterns.

Definition of done:

Someone walking past the screen understands this is a home operating layer, not a chat app.

Focused verification:

- Run app locally.
- Browser/Playwright visual check of the root screen.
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
- Add source badges and confidence labels.
- Add UI preference state for color, text size, contrast, and density.
- Preferences visibly affect typography, spacing, card size, and layout.
- Keep widget props serializable so they can later become A2UI-compatible.

Definition of done:

The idle dashboard has visual richness: rings, timelines, colored status cards, pill labels, source badges, and accessibility controls.

Focused verification:

- Browser/Playwright check at desktop/tablet-like viewport.
- Confirm preferences visibly change layout.
- Add/update `docs/code/` notes for widgets.

## Chunk 4: Moment Collision Trigger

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

Definition of done:

The app transitions from passive dashboard to active generated-surface prompt.

Focused verification:

- Manual/browser check: click trigger, see collision state and call-to-action.

## Chunk 5: Deterministic Golden-Path Resolver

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
- User can choose meal, choose workout intensity, arm ticket alert, approve fake email, snooze car bill, and finalize plan.
- Every click updates visible UI and audit trail.
- This is the fallback if Gemini fails.

Definition of done:

Presenter can click through the full demo without any model call.

Focused verification:

- Browser walkthrough.
- Prefer Playwright/DOM audit if selectors are stable.
- Commit this as a major checkpoint.

## Chunk 6: Approval Flows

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

Definition of done:

No consequential action happens invisibly. Approval produces a visible receipt.

Focused verification:

- Manual/browser walkthrough for approve/edit/reject states.
- Confirm health/email/money rules are visible.

## Chunk 7: Generated UI Surface Through A2UI

Product goal:

Turn the deterministic resolver into real Generative UI.

Build outcome:

Gemini receives fake state and generates a structured UI plan using the trusted component catalog.

Technical meaning:

- Use Gemini as a surface planner, not renderer.
- Model output may choose components, priority, layout size/weight, copy, visual emphasis, and actions.
- Model output may not emit arbitrary HTML, CSS, SVG, or code.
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

Definition of done:

Judges can see the interface adapt to the person, not just the task.

Focused verification:

- Browser check before/after preference changes.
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

Definition of done:

The two-minute script can be rehearsed repeatedly without failures.

Focused verification:

- Full browser walkthrough.
- Playwright DOM/ARIA audit.
- Production build.

## Component Catalog Strategy

Core components from the action plan:

```text
MomentCanvas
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
```
