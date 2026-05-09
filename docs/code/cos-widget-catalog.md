# COS Widget Catalog

Code:

- `app/src/components/cos/core-widgets.tsx`
- `app/src/lib/cos/dashboard-model.ts`

Purpose:

Provide the trusted React component catalog for COS.ai idle/dashboard surfaces. This is the catalog future A2UI/Gemini planning should compose through safe props instead of raw HTML, CSS, Tailwind classes, SVG, or arbitrary component names.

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

- `MomentCanvas`: wall-tablet environment, brand/status/header, large clock/location, safe shell for generated moments.
- `AmbientWidgetGrid`: trusted grid surface for idle and later resolver compositions.
- `SignalTile`: small feed-backed status tile with allowlisted icon, tone, source, confidence, priority.
- `TimelineRail`: schedule backbone for dinner/workout/PSV sequencing.
- `HealthTrendTile`: wellness-only health summary; never diagnoses.
- `MacroWheel`: CSS conic protein progress, calories, dinner status, best meal cue.
- `ApprovalTray`: visible human-in-the-loop tray for email/ticket/bill actions; actions are metadata and route through trusted callbacks.
- `AuditTrailRibbon`: persistent trust layer showing demo mode, approval gate, sources, and local preview actions.
- `PreferenceDock`: local UI controls for accent, large text, high contrast, relaxed density, and focus mode.

Data/model decisions:

- `dashboard-model.ts` maps deterministic feeds into serializable widget props.
- Future agents may control component order, priority, copy, status, visibility, and action metadata.
- Future agents may not control raw styling, raw HTML, arbitrary component names, or direct side effects.
- `CosActionMeta` is intentionally metadata-only. The shell decides what a click actually does.

Environment adaptations:

- Stitch code used CDN Tailwind, Material Symbols, Inter/Space Grotesk, and one-off HTML. The repo implementation uses the existing Tailwind 4 setup, Lucide icons, Plus Jakarta/Spline Sans fonts, and React components.
- Macro visualization is a CSS conic wheel, not a new chart dependency.
- Approval actions currently update a local audit note only. Real resolver actions belong to the later approval chunk.

Verification:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run check:cos-fixtures`
- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000`
- Browser/Playwright pass should check preference toggles, no primary chat input, no horizontal overflow, and visible trust/source cues.

Future liabilities:

- Lower-priority catalog components still need full resolver versions: `MealOptionShelf`, `WorkoutRecoveryCard`, `TicketGuardrailCard`, `EmailApprovalDiff`, `BillReminderCard`, and `FinalPlanCard`.
- The next chunk should add a visible “Evening Collision” trigger and reuse `MomentCanvas` instead of adding a modal.
- Keep adding widgets to this catalog before exposing them to A2UI/Gemini composition.
