# Multi-Persona GenUI Showcase

Code:

- `app/src/lib/cos/persona-model.ts`
- `app/src/components/cos/persona-widgets.tsx`
- `app/src/components/cos/george-flow.tsx`
- `app/src/components/cos/marta-flow.tsx`
- `app/src/components/cos/cos-wall-shell.tsx`
- `app/src/app/api/cos/widget-plan/route.ts`

Purpose:

Show that COS.ai is not one hardcoded dashboard. The same trusted shell and Gemini planner now produce visibly different UI surfaces for three people:

- Ignat: fitness/protein/PSV evening resolver at `/evening`.
- George: finance, stocks, world news, portfolio, and inbox at `/george`.
- Marta: household care overview at `/marta`.

GenUI boundary:

- `POST /api/cos/widget-plan` now accepts `{ personaId, stage }`.
- Supported personas: `ignat`, `george`, `marta`.
- Supported George stages: `briefing`, `stockOverview`.
- The model may choose widget order, title, copy, size, priority, and reason.
- The model may not choose raw HTML, raw CSS, Tailwind, arbitrary components, external APIs, trades, emails, purchases, calendar edits, or medical decisions.
- React renders only trusted allowlisted widgets.

George flow:

1. `/george` automatically asks Gemini for a `briefing` plan.
2. Gemini returns a finance/news surface with market pulse, world news, portfolio risk, finance inbox, and a stock overview prompt.
3. George clicks `Yes, open overview`.
4. The app calls Gemini again with `stage: "stockOverview"`.
5. The generated overview renders chart-heavy trusted widgets using fake data:
   - `ASML +7.8%`
   - `NVDA +6.4%`
   - `ADYEN +5.1%`

Marta flow:

- `/marta` automatically asks Gemini for a `care` plan.
- The route uses calmer, room-readable cards and shows care reminders, medication, family messages, appointment timing, and grocery reminders.
- User-facing copy intentionally hides planner/model internals. The presenter can explain Gemini, safety rules, and the trusted catalog verbally while the UI looks like a real product.

Model choice:

- Default planner model is now `gemini-2.5-flash-lite` for lower latency.
- Local Vertex Express mode is configured through ignored `app/.env`.
- `app/.env.example` documents `GOOGLE_GENAI_USE_VERTEXAI`, `GOOGLE_API_KEY`, `GOOGLE_CLOUD_PROJECT`, and `GOOGLE_CLOUD_LOCATION`.

Verification:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run check:cos-fixtures`
- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/george`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/marta`
- Playwright golden path checks:
  - home shows Ignat, George, Marta;
  - Ignat still reaches final plan;
  - George generates briefing, then stock overview charts;
  - Marta renders care overview;
  - no horizontal overflow.

Future notes:

- Keep all George market/news data fake unless explicitly adding live APIs.
- If Gemini quota is slow, the deterministic fallback plans preserve the demo.
- If adding another persona, add data and fallback plan first, then expose only trusted widgets to the planner.
