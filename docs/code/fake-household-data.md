# Fake Household Data

Code:

- `app/src/lib/cos/evening-scenario.json`
- `app/src/lib/cos/fake-household-data.ts`
- `app/src/lib/cos/dashboard-model.ts`
- `app/scripts/check-cos-fixtures.mjs`

Purpose:

Provide the deterministic COS.ai demo world for Chunk 2. This is the stable data contract for future widgets, the resolver state machine, A2UI composition, and Gemini planning.

Design decisions:

- The JSON file is the single source of truth for the evening scenario.
- TypeScript accessors return cloned feed objects so consumers do not mutate shared fixture state.
- Every feed returns `{ source, timestamp, confidence, records }`.
- All data is local and fake. No external APIs, no paid services, no real email/calendar/ticket/bank/health integrations.
- Stitch is now integrated as visual reference. The React widget catalog consumes this data contract instead of importing Stitch HTML.
- Dinner status is explicit: dinner is not planned, a suggested dinner time exists, and meal options are attached to the macro snapshot for later resolver use.

Feeds:

- `COS Calendar Mock`
- `Apple Health Import Mock`
- `Yazio Macro Snapshot Mock`
- `Pantry Snapshot Mock`
- `Inbox Provider Mock`
- `AutoCare Ledger Mock`
- `PSV FanFeed Mock`
- `User Rules Mock`
- `COS UI Preferences Mock`

How it connects:

- `CosWallShell` reads `getTonightSignals()` and `getVisibleSourceBadges()` from `@/lib/cos`.
- `getIdleDashboardModel()` maps the typed accessors into serializable widget props for the idle dashboard.
- Chunk 4/5 widgets should reuse `dashboard-model.ts` or add small resolver-specific model helpers instead of reading component internals.
- Later A2UI/Gemini work should serialize these feed outputs instead of reading UI component internals.

Verification:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run check:cos-fixtures`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000`

Liabilities / future notes:

- The Python LangGraph agent still uses scaffold demo tools. Wire this data into the agent only when the A2UI/Gemini chunk starts.
- The current shell uses the full dashboard model for idle widgets, but resolver-specific choices are not implemented yet.
- Keep all golden-path values deterministic until the final demo is stable.
