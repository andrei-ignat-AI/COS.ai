# COS Widget Catalog

Code:

- `app/src/components/cos/core-widgets.tsx`
- `app/src/components/cos/resolver-widgets.tsx`
- `app/src/lib/cos/dashboard-model.ts`
- `app/src/lib/cos/resolver-model.ts`

Purpose:

Provide the trusted React component catalog for COS.ai idle/dashboard and resolver surfaces. This is the catalog Gemini/A2UI-style planning composes through safe props instead of raw HTML, CSS, Tailwind classes, SVG, or arbitrary component names.

Stitch references used:

- `stitch-handoff/COS_ai_DESIGN.md`
- `stitch-handoff/cos.ai_product_brief_prd.md`
- `stitch-handoff/stitch_cos.ai_ambient_living_os/living_room_os/DESIGN.md`
- `stitch-handoff/stitch_cos.ai_ambient_living_os/ambient_idle_dashboard/screen.png`
- `stitch-handoff/stitch_cos.ai_ambient_living_os/generated_evening_resolver/screen.png`
- `stitch-handoff/stitch_cos.ai_ambient_living_os/final_plan/screen.png`
- `stitch-handoff/stitch_cos.ai_ambient_living_os/large_text_high_contrast_resolver/screen.png`
- Extracted Stitch `code.html` files were used only for spacing, hierarchy, warm-glass, and card behavior reference.

Implemented components:

- `MomentCanvas`: wall-tablet environment, brand/status/header, compact clock/location, notification center, safe shell for generated moments.
- `AmbientWidgetGrid`: trusted grid surface for idle and later resolver compositions.
- `SignalTile`: small feed-backed status tile with allowlisted icon, tone, source, confidence, priority.
- `TimelineRail`: schedule backbone for dinner/workout/PSV sequencing.
- `HealthTrendTile`: wellness-only health summary; never diagnoses.
- `MacroWheel`: CSS conic protein progress, calories, dinner status, best meal cue.
- `ApprovalTray`: visible human-in-the-loop tray for email/ticket/bill actions; actions are metadata and route through trusted callbacks.
- `AuditTrailRibbon`: still available, but no longer used as a bulky idle element. The current demo records interaction history in `MomentCanvas` notification center.
- `PreferenceDock`: local UI controls for accent, large text, high contrast, relaxed density, and focus mode.
- `MealOptionShelf`: trusted dinner selection widget backed by deterministic macro/pantry data.
- `WorkoutRecoveryCard`: wellness-only lighter-workout choice backed by recovery data.
- `TicketGuardrailCard`: PSV ticket alert/watch widget; alert-only and never-buy automatically.
- `EmailApprovalDiff`: landlord email original/draft comparison with explicit approval.
- `BillReminderCard`: car invoice reminder/snooze widget; no payment behavior.
- `FinalPlanCard`: final receipt card that unlocks only after required choices/approvals are complete.

Data/model decisions:

- `dashboard-model.ts` maps deterministic feeds into serializable idle widget props.
- `resolver-model.ts` maps the same deterministic feeds into resolver widget props, state helpers, final-plan lines, notification events, and the Gemini planner prompt.
- Future agents may control component order, priority, copy, status, visibility, and action metadata.
- Future agents may not control raw styling, raw HTML, arbitrary component names, or direct side effects.
- `CosActionMeta` is intentionally metadata-only. The shell decides what a click actually does.

Environment adaptations:

- Stitch code used CDN Tailwind, Material Symbols, Inter/Space Grotesk, and one-off HTML. The repo implementation uses the existing Tailwind 4 setup, Lucide icons, Plus Jakarta/Spline Sans fonts, and React components.
- Macro visualization is a CSS conic wheel, not a new chart dependency.
- Resolver actions currently update local React state and write notification-center events only. Real external effects remain out of scope.
- Gemini planner output is validated against `resolverWidgetPlanSchema` and completed with fallback widgets before rendering.

Verification:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run check:cos-fixtures`
- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/evening`
- Browser/Playwright pass should check preference toggles, no primary chat input, no horizontal overflow, route transition, resolver generation, all approval clicks, and final plan.

Future liabilities:

- The resolver widgets are demo-grade. Keep future refinements small and preserve the trusted allowlist boundary.
- If A2UI or LangGraph later composes the same surface, route it through this catalog instead of duplicating UI logic.
