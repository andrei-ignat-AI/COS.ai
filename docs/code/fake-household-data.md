# Fake Household Data

Code:

- `app/src/lib/cos/evening-scenario.json`
- `app/src/lib/cos/fake-household-data.ts`
- `app/scripts/check-cos-fixtures.mjs`

Purpose:

Provide the deterministic COS.ai demo world for Chunk 2. This is the stable data contract for future widgets, the resolver state machine, A2UI composition, and Gemini planning.

Design decisions:

- The JSON file is the single source of truth for the evening scenario.
- TypeScript accessors return cloned feed objects so consumers do not mutate shared fixture state.
- Every feed returns `{ source, timestamp, confidence, records }`.
- All data is local and fake. No external APIs, no paid services, no real email/calendar/ticket/bank/health integrations.
- Stitch may replace visual renderers later, but it should consume this data contract rather than inventing a parallel product scenario.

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
- Chunk 3 widgets should consume the typed accessors directly.
- Later A2UI/Gemini work should serialize these feed outputs instead of reading UI component internals.

Verification:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run check:cos-fixtures`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000`

Liabilities / future notes:

- The Python LangGraph agent still uses scaffold demo tools. Wire this data into the agent only when the A2UI/Gemini chunk starts.
- The current shell uses only summary signals and source badges. Chunk 3 should use the full feeds for widgets.
- Keep all golden-path values deterministic until the final demo is stable.
