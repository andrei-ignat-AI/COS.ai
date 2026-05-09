# COS Wall Shell

Code:

- `app/src/components/cos/cos-wall-shell.tsx`
- `app/src/components/cos/core-widgets.tsx`
- `app/src/lib/cos/dashboard-model.ts`

Purpose:

Render the deterministic COS.ai home surface at `/`. This is now the Stitch-guided idle wall tablet home screen that leads into the generated evening resolver flow.

Design decisions:

- Uses the Stitch handoff as visual reference, especially warm Living Room OS surfaces, large clock, amber action-required states, source badges, and high-contrast accessibility variant.
- Keeps the home screen deterministic. No model call happens on `/`.
- Uses local state only for preference toggles.
- Shows Tonight signals, source badges, user rules, approval cues, and the bounded-autonomy trust line: “Nothing irreversible without approval.”
- Replaces the large idle audit ribbon with a compact notification center in `MomentCanvas`.
- Provides one obvious product CTA: `Simulate evening collision`, which navigates to `/evening`.
- Uses existing stack only: React, Next, Tailwind, CSS variables, and Lucide icons.
- Converts the shell from a one-off brand page into a composed trusted widget catalog.

How it connects:

- `app/src/app/page.tsx` renders `CosWallShell` as the root route.
- `app/src/lib/cos/` provides deterministic feeds and `getIdleDashboardModel()`.
- `core-widgets.tsx` provides `MomentCanvas`, `AmbientWidgetGrid`, `SignalTile`, `TimelineRail`, `HealthTrendTile`, `MacroWheel`, `ApprovalTray`, `AuditTrailRibbon`, and `PreferenceDock`.
- `/evening` renders `CosEveningFlow` for the collision/resolver/final demo path.
- `app/src/app/layout.tsx` still wraps the app with CopilotKit and the existing A2UI catalog for later chunks.
- `enableInspector={false}` is set on `CopilotKit` so the dev inspector does not contaminate the product shell on localhost.
- COS-specific tokens live in `app/src/app/globals.css` and do not replace the scaffold's base semantic tokens.

Verification:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build`
- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000`
- Browser and Playwright flow checks at desktop/tablet sizes, including no horizontal overflow, no chat input, and working navigation to `/evening`.

Liabilities / future notes:

- The home screen is intentionally simple now. Detailed generated UI behavior belongs to `/evening`.
- The Next dev-tools button appears only in dev mode; it is not product UI.
