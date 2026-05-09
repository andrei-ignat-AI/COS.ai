# COS Wall Shell

Code:

- `app/src/components/cos/cos-wall-shell.tsx`
- `app/src/components/cos/core-widgets.tsx`
- `app/src/lib/cos/dashboard-model.ts`

Purpose:

Render the deterministic COS.ai home surface at `/`. This is now the Stitch-guided idle wall tablet dashboard before A2UI composition or Gemini planning exists.

Design decisions:

- Uses the Stitch handoff as visual reference, especially warm Living Room OS surfaces, large clock, amber action-required states, source badges, and high-contrast accessibility variant.
- Keeps the screen deterministic. No model call and no generated UI.
- Uses local state only for preference toggles and preview approval clicks. Preview actions update the audit ribbon but do not call external APIs or mutate household data.
- Shows Tonight signals, source badges, user rules, approval cues, and audit trail from the fake household data layer plus the bounded-autonomy trust line: “Nothing irreversible without approval.”
- Uses existing stack only: React, Next, Tailwind, CSS variables, and Lucide icons.
- Converts the shell from a one-off brand page into a composed trusted widget catalog.

How it connects:

- `app/src/app/page.tsx` renders `CosWallShell` as the root route.
- `app/src/lib/cos/` provides deterministic feeds and `getIdleDashboardModel()`.
- `core-widgets.tsx` provides `MomentCanvas`, `AmbientWidgetGrid`, `SignalTile`, `TimelineRail`, `HealthTrendTile`, `MacroWheel`, `ApprovalTray`, `AuditTrailRibbon`, and `PreferenceDock`.
- `app/src/app/layout.tsx` still wraps the app with CopilotKit and the existing A2UI catalog for later chunks.
- `enableInspector={false}` is set on `CopilotKit` so the dev inspector does not contaminate the product shell on localhost.
- COS-specific tokens live in `app/src/app/globals.css` and do not replace the scaffold's base semantic tokens.

Verification:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build`
- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000`
- Playwright/browser screenshot and geometry check at desktop/tablet sizes, including preference toggles.

Liabilities / future notes:

- The shell is still idle-mode only. Chunk 4 should add the visible Evening Collision trigger.
- Chunk 5 should add the deterministic resolver flow using the same catalog.
- The Next dev-tools button appears only in dev mode; it is not product UI.
