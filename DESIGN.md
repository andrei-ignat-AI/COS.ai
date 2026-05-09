# COS.ai Design Charter

Scope: stable visual and interaction rules for the current hackathon prototype.

Detailed design memory lives in `docs/agent/UI-DESIGN-SYSTEM.md`. Product memory lives in `docs/agent/PROJECT-SPECIFICS.md`.

## Direction

Design language: **COS Ambient Glass**, now tuned by the Stitch **Living Room OS / Golden Hour** handoff.

COS.ai should feel like a premium wall-mounted household operating system, not a SaaS dashboard, chatbot, or Apple clone.

Core traits:

- Large wall-readable typography.
- Dark high-contrast evening surface.
- Electric cobalt primary accents.
- Warm amber urgency/highlight accents.
- Emerald success/approved states.
- Warm charcoal glass surfaces inspired by the Stitch handoff.
- Huge calm clock and spacious wall-tablet safe zones in idle mode.
- Calm ambient idle state.
- Dramatic generated resolver state.
- Source badges, rule pills, and audit receipts as first-class UI.
- Big approval buttons and obvious bounded-autonomy controls.

## Runtime UI Rule

The model may compose trusted widgets. It may not generate arbitrary HTML, CSS, raw Tailwind class strings, SVG, or React components.

Agent controls:

- component choice
- priority
- size
- layout intent
- visibility
- copy/data
- action metadata

Frontend controls:

- styling
- responsive layout
- motion
- accessibility
- validation
- click handlers
- final rendering

## Trusted Widget Catalog

Build toward these COS.ai widgets:

- `MomentCanvas`
- `AmbientWidgetGrid`
- `SignalTile`
- `TimelineRail`
- `HealthTrendTile`
- `MacroWheel`
- `MealOptionShelf`
- `WorkoutRecoveryCard`
- `TicketGuardrailCard`
- `EmailApprovalDiff`
- `BillReminderCard`
- `AuditTrailRibbon`
- `PreferenceDock`

## Personalization Must Affect Layout

Preferences are not cosmetic only:

- text size changes grid density and card height;
- high contrast reduces transparency and sharpens borders;
- relaxed density increases spacing and button size;
- focus mode collapses non-urgent cards and emphasizes one decision at a time;
- PSV mode enlarges match context and kickoff countdown.

## QA Gate

After meaningful UI work, verify:

- no primary screen looks like a chat wrapper;
- key text is readable from a wall/tablet distance;
- buttons are large and clickable;
- no text overlaps or clips in large-text mode;
- approval actions are obvious;
- audit trail is visible;
- no irreversible-looking action happens without approval;
- browser/Playwright check passes.
