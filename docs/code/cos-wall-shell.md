# COS Wall Shell

Code: `app/src/components/cos/cos-wall-shell.tsx`

Purpose:

Render the deterministic COS.ai home surface at `/`. This is the first visible product layer before A2UI composition or Gemini planning exists.

Design decisions:

- Uses **COS Ambient Glass** from `DESIGN.md`: dark evening surface, cobalt primary accents, amber attention states, emerald trust state, large wall-readable type, and glass panels.
- Keeps the screen deterministic. No model call, no generated UI, and no user actions yet.
- Shows Tonight signals and source badges from the fake household data layer plus the bounded-autonomy trust line: “Nothing irreversible without approval.”
- Uses existing stack only: React, Next, Tailwind, CSS variables, and Lucide icons.

How it connects:

- `app/src/app/page.tsx` renders `CosWallShell` as the root route.
- `app/src/lib/cos/` provides the Tonight signals and source badges.
- `app/src/app/layout.tsx` still wraps the app with CopilotKit and the existing A2UI catalog for later chunks.
- `enableInspector={false}` is set on `CopilotKit` so the dev inspector does not contaminate the product shell on localhost.
- COS-specific tokens live in `app/src/app/globals.css` and do not replace the scaffold's base semantic tokens.

Verification:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000`
- Playwright screenshot and geometry check at `1512x982`, `1440x1000`, `1920x1080`, and `1024x768`.

Liabilities / future notes:

- This is still a brand shell. Chunk 3 should turn the visible pieces into richer dashboard widgets backed by the full fake feeds.
- Chunk 3 should convert the visual pieces into reusable trusted widgets such as `AmbientWidgetGrid` and `SignalTile`.
- The Next dev-tools button appears only in dev mode; it is not product UI.
