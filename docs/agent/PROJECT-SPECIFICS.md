# COS.ai Project Specifics

Last updated: 2026-05-09.

Source action plan: `/Users/_iggnat_/Documents/TUe/Year 4/Q1/Human and Ethical Aspects of AI/ETHICS_NOTES/Action Plan.md`.

Source UI design plan: `/Users/_iggnat_/Documents/TUe/Year 4/Q1/Human and Ethical Aspects of AI/ETHICS_NOTES/UI Design Information.md`.

This file is the durable product brain for the current hackathon build. Read it after `STATUS.md` when resuming.

## North Star

COS.ai means **Chief Operating System**.

We are not building a dashboard. We are building a **moment resolver**.

The dashboard is the idle state. The generated surface is the product.

The demo is not:

```text
Ask a question -> get an answer.
```

The demo is:

```text
Life creates a collision -> COS.ai generates an operating surface -> the human approves actions -> the household plan updates.
```

## Product Thesis

People do not need more apps. They need an operating layer for the invisible work between apps.

Calendar knows events. Health apps know body signals. Meal apps know macros. Email knows messages. Bank apps know bills. Ticket platforms know interests. Smart-home dashboards know devices.

COS.ai combines these signals into a visible, editable, bounded operating surface:

```text
Given tonight's workout, protein gap, PSV kickoff, sleep debt, car bill,
landlord email, and ticket alert, here is the sane plan.
Approve these actions, edit these, reject these, and nothing irreversible
happens without consent.
```

Pitch line:

```text
COS.ai handles the moments that fall between apps.
```

Trust line:

```text
COS.ai turns autonomy into buttons.
```

## Market Story

Use these anchors in pitch and demo narration:

- Deloitte Women @ Work 2025: domestic responsibility, care friction, stress, mental health, lost workdays, and economic loss make household operating load a serious problem, not a toy problem.
- USC Dornsife cognitive household labor research: mothers reported carrying about 73% of cognitive household labor, linked to stress, burnout, depression, and relationship dissatisfaction.
- McKinsey European agentic commerce 2026: consumers are more willing to outsource cognition than control. COS.ai therefore uses bounded delegation: reason, compare, draft, schedule, and prepare; ask before consequential actions.
- Deloitte Dutch Digital Consumer Trends: GenAI usage is high, but trust is fragile.
- EY AI Sentiment Index: consumers use AI but are uncomfortable with fully autonomous agent-led systems.
- PwC Voice of the Consumer 2025: health, convenience, sustainability, technology-supported lifestyle choices, and cost-of-living pressure are active consumer concerns.
- Accenture Life Trends 2025: people want a healthier relationship with technology while online trust degrades.

Market spine:

```text
Mental load is real.
Consumers already use AI.
Consumers do not trust invisible autonomy.
Health, convenience, and cost pressure are everyday priorities.
The next interface must be proactive, bounded, visible, and editable.
```

## Hackathon Slice

Build **COS.ai Evening Mission Control**.

Do not build the full life OS.

Build one wall-mounted tablet experience, one simulated household, one complex evening, one generated control surface, several approvals, and one final plan.

The slice:

```text
17:42, Eindhoven.

COS.ai notices:
- PSV kickoff at 20:00
- Workout routine still incomplete
- Apple Health mock says recovery is low
- Yazio mock says protein is short
- Dinner is not planned
- Car invoice is due tomorrow
- Landlord email needs a reply
- Ticket alert appears under the user's budget guardrail

COS.ai generates:
The Evening Resolver
```

## Demo Household

```text
Household: De Vries / Ignat apartment
Location: Eindhoven
Device: COS.ai wall tablet in living room
Mode: Evening Mission Control
Favorite team: PSV
Preferred UI color: electric cobalt with warm amber highlights
Accessibility preference: large readable text, high contrast, relaxed spacing
Diet goal: high protein, moderate calories
Workout routine: 4 days/week strength + recovery-aware scheduling
Autonomy style: draft and prepare freely, ask before sending/spending/scheduling
```

## UI Direction

Design language: **COS Ambient Glass**.

COS.ai should feel like a premium wall-mounted household operating system:

```text
dark high-contrast evening surface
warm ambient glass
electric cobalt primary accents
amber highlights / warnings
emerald approved states
large readable typography
generous spacing
soft depth
calm idle state
dramatic resolver state
source badges and audit receipts as product UI
```

Do not imitate Apple directly. Apple Health/Yazio are fake feed metaphors, not UI or SDK dependencies.

Primary visual states:

```text
Ambient Idle OS:
calm, glanceable, living-room friendly

Generated Moment Resolver:
dramatic, rich, actionable, appears only after collision
```

Detailed UI rules live in:

- `DESIGN.md`
- `docs/agent/UI-DESIGN-SYSTEM.md`

## Fake Tool World

All data is fake, deterministic, and controlled. It should feel live but never depend on external APIs.

Say in the demo:

```text
For reliability, all data is seeded fake data, but the agent treats it like a live tool layer.
```

Visible source labels:

```text
COS Calendar Mock
Apple Health Import Mock
Yazio Macro Snapshot Mock
PSV FanFeed Mock
AutoCare Ledger Mock
Inbox Provider Mock
Pantry Snapshot Mock
Weather/Commute Mock
```

Every fake tool result should include:

```text
source
timestamp
confidence
records
```

Example event cluster:

```text
17:42
COS.ai detects an evening collision.

Calendar:
- Workout scheduled at 19:00, 45 minutes
- PSV kickoff at 20:00
- Landlord visit proposed tomorrow at 10:30

Health:
- Resting heart rate is 8 bpm above 14-day baseline
- Sleep last night: 5h 52m
- HRV trend: lower than usual
- COS.ai should suggest a lighter workout, not medical advice

Macros:
- Calories remaining: 820
- Protein remaining: 58g
- Carbs available: moderate
- User wants a meal under 25 minutes

Pantry:
- Greek yogurt
- chicken wraps
- lentils
- eggs
- spinach
- rice
- tomatoes
- protein shake

PSV:
- Kickoff at 20:00
- Ticket resale alert: two seats appeared at EUR 72 each
- User rule: alert under EUR 75, never buy automatically

Car:
- Maintenance invoice due tomorrow
- Amount: EUR 312.40
- Expected range: EUR 250-EUR 350
- User rule: bills in expected range can be snoozed or queued, not paid in demo

Inbox:
- Landlord asks to confirm appointment
- User rule: draft household emails, never send without approval
```

## Wow Moment

The wall starts calm:

```text
Good evening.
3 routines left.
2 approvals waiting.
1 health trend worth noticing.
PSV in 2h 18m.
```

Then:

```text
COS.ai found a collision:
Workout + Dinner + PSV + Email + Bill + Ticket Alert
```

User taps:

```text
Resolve evening
```

Generated surface:

```text
COS.ai Evening Resolver
"You can still hit protein, catch kickoff, and avoid overtraining tonight."

18:10 Dinner prep
18:40 Light workout
19:20 Shower/reset
20:00 PSV kickoff

Meal Macro Card:
- Chicken pita bowl
- +54g protein

Workout Recovery Card:
- 30-min lighter strength plan
- because recovery is low

Ticket Guardrail:
- 2 seats at EUR 72
- Alert only, no buy

Landlord Email Approval:
- Draft ready, not sent
- Approve / edit / reject

Car Bill Card:
- Due tomorrow

Audit Trail:
- Nothing irreversible yet
```

Then the user changes UI preferences:

```text
Text size: Large
Favorite color: Cobalt
Density: Relaxed
```

The layout regenerates with bigger cards, fewer columns, larger timeline, and high-contrast action buttons. This is the Generative UI flex: the UI shape changes for the person, not just the text.

## Rules Layer

The rules layer is the trust architecture and product moat.

Rules to show visibly:

```text
Tickets:
Alert me under EUR 75, never buy automatically.

Email:
Draft household emails, never send without approval.

Health:
Use trends for wellness suggestions only. Never diagnose.

Money:
Bills inside expected range can be queued. Payments require approval.

Calendar:
Suggest changes freely. Confirm before editing calendar.
```

Use this pitch:

```text
COS.ai is not full autonomy. It is governed autonomy.
```

## Demo Script

### 0:00-0:20

Show idle wall tablet.

Say:

```text
This is COS.ai, Chief Operating System. It is a living-room OS for the invisible work of daily life.
```

Show:

```text
PSV at 20:00
Workout pending
Protein short
Landlord email waiting
Car invoice due tomorrow
```

### 0:20-0:40

Trigger simulated event cluster.

Say:

```text
The data is fake and deterministic for the demo, but the agent treats it as life feeds:
calendar, health, macros, inbox, car ledger, and ticket alerts.
```

COS.ai says:

```text
Evening Collision detected.
Generate resolver?
```

### 0:40-1:10

Click generate.

Say:

```text
This interface did not exist before. COS.ai generated the control surface for this exact moment.
```

Show timeline, health trend, macro wheel, meal choice, workout recommendation, ticket guardrail, email approval, and car bill card.

### 1:10-1:35

Interact:

```text
Choose chicken pita bowl
Use lighter workout
Approve landlord email
Arm ticket watch
Snooze car invoice
```

After each action, cards update and audit trail grows.

### 1:35-1:50

Change accessibility preference:

```text
Text size: Large
Contrast: High
Density: Relaxed
```

Say:

```text
COS.ai does not just generate content. It generates the interface shape for the person using it.
```

### 1:50-2:00

Finalize plan.

Say:

```text
The human stays in control. COS.ai prepares, explains, asks, acts after approval, and records everything.
```

End on:

```text
Tonight resolved.
Nothing irreversible happened without approval.
```

## Final Plan Artifact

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

## What To Cut

Cut:

```text
Real Apple Health integration
Real Yazio integration
Real email sending
Real calendar writing
Real ticket buying
Real bank/payment actions
Real football API
Real medical advice
Multi-user accounts
Database persistence
Voice
MCP Apps
Open-ended HTML generation
Stitch MCP setup unless already ready and explicitly chosen
Motion/Magic UI/Tremor installs unless explicitly approved
Cloud deployment services unless explicitly approved
```

Keep:

```text
Wall OS
Proactive event detection
Fake but rich life feeds
Generated Moment Resolver
Human approvals
Dynamic visual personalization
Final plan
Audit trail
```

## Robustness Rules

```text
1. The deterministic golden path must always work.
2. Gemini may improve or regenerate the UI, but never be required for the demo to continue.
3. Every model output is validated.
4. Last valid UI remains on screen if the model fails.
5. All fake tools return deterministic data.
6. No arbitrary generated HTML.
7. Every irreversible-looking action requires approval.
8. Health cards must say wellness trend, not diagnosis.
9. Email sending is demo-mode unless explicitly wired later.
10. The final two-minute path must be rehearsable with no typing.
```

## Final Recommendation

Build **COS.ai Evening Mission Control**:

```text
A living-room OS detects a messy evening
        ->
Gemini + fake tools reason over life signals
        ->
A2UI renders a custom interactive resolver
        ->
User approves email, meal, workout, ticket watch, bill reminder
        ->
COS.ai updates the plan and audit trail
```
