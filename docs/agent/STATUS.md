# Status

Last updated: 2026-05-09 17:48 Europe/Amsterdam.

## Current Goal

Build **COS.ai** for the Eindhoven Generative UI Global Hackathon. The prototype should show a living-room Chief Operating System that generates different trusted interactive UI surfaces for different people, with Ignat's evening resolver as the core golden path and George/Marta as fast persona-specific GenUI proof.

## Latest Decisions

- Use layered memory files: short `AGENTS.md` plus detailed `docs/agent/*` files.
- Keep `AGENTS.md` as the authoritative cross-agent instruction file.
- Keep `CLAUDE.md` as a thin compatibility shim.
- Keep `WORKFLOWS.md` as lightweight project workflows, not formal packaged skills.
- Main build path is `app/` with CopilotKit + A2UI + LangGraph.
- `tools/mcp-app/` remains isolated for MCP Apps because it uses Zod 4 while the main app uses Zod 3.
- Prefer collaborative agent behavior first; full autonomy is a stretch goal.
- User coding guidance has been categorized into hard rules, documentation practice, heuristics, agentic mindset, and verification heuristics in `docs/agent/ENGINEERING.md`.
- Gemini 2.5 Flash-Lite is the default target model for planner calls because this demo needs low latency and high-throughput widget composition; official Google/Gemini docs are centralized in `docs/google/`.
- Gemini package inspection found no missing install for basic Gemini 2.5 Flash text generation, structured outputs, or function calling.
- GitHub repo research is saved in `docs/agent/GITHUB-REPOS.md`; strongest implementation lesson is to keep A2UI as the main constrained path and treat open-ended HTML/iframe generation as a stretch/special artifact path.
- ChatGPT Pro brainstorming handoff prompt is saved in `docs/agent/CHATGPT-PRO-PROMPT.md`.
- MCP Apps / Manufact / mcp-use setup was cross-checked against first-party sources and summarized in `docs/agent/MCP-APPS-MANUFACT.md`.
- `tools/mcp-app/` now includes first-party MCP Apps/MCP-UI packages: `@modelcontextprotocol/ext-apps@1.7.1` and `@mcp-ui/server@6.1.0`.
- Partner tool setup is recorded in `docs/agent/PARTNER-TOOLS.md`.
- Custom widget strategy is recorded in `docs/agent/WIDGET-STRATEGY.md`.
- A2UI/CopilotKit/LangGraph remains the main build path. MCP Apps, A2A, Google ADK, and Daytona are optional paths, not default complexity.
- Python Google ADK is installed for Google-native A2UI/A2A/MCP experiments; TypeScript `@google/adk` is intentionally not installed in `app/` to avoid Zod 4 churn in the Zod 3 CopilotKit app.
- Product direction is now selected: `COS.ai`, Chief Operating System for everyday life.
- Hackathon slice is `COS.ai Evening Mission Control`, not a generic dashboard or chat app.
- Source action plan was ingested from `/Users/_iggnat_/Documents/TUe/Year 4/Q1/Human and Ethical Aspects of AI/ETHICS_NOTES/Action Plan.md`.
- Durable product memory now lives in `docs/agent/PROJECT-SPECIFICS.md`.
- Durable execution manager now lives in `docs/agent/ACTION-CHUNKS.md`.
- Build must proceed one action chunk at a time. Current next chunk is Chunk 1: Brand And Mission Shell.
- Initial demo should cut MCP Apps, real external APIs, real email/calendar/ticket/bank actions, database persistence, voice, and open-ended HTML generation.
- UI design direction is now selected: **COS Ambient Glass**, a premium wall-mounted household OS visual language.
- Source UI design plan was ingested from `/Users/_iggnat_/Documents/TUe/Year 4/Q1/Human and Ethical Aspects of AI/ETHICS_NOTES/UI Design Information.md`.
- Concise design charter now lives in root `DESIGN.md`; detailed UI design system now lives in `docs/agent/UI-DESIGN-SYSTEM.md`.
- Model layout control is restricted to safe levers: priority, size, density, emphasis, placement intent, and visibility. Frontend owns styling.
- Testing/deployment guidance is now part of the plan: Playwright/demo path checks after UI chunks; default deployment remains local laptop until explicitly changed.
- Chunk 1 is implemented: root `/` now shows the COS.ai Evening Mission Control wall shell instead of the scaffold chat-first layout.
- CopilotKit remains mounted for later A2UI/CopilotKit work, but its localhost web inspector is explicitly disabled so it does not contaminate the product shell.
- Chunk 2 is implemented: deterministic fake household feeds now live under `app/src/lib/cos/`.
- Stitch output has now been integrated as visual reference for the idle dashboard. The repo does not paste Stitch HTML/CSS; it extracts warm glass, layout rhythm, source/rule badges, action-required treatment, and accessibility controls into trusted React widgets.
- Chunk 3 is implemented as the Stitch-guided idle dashboard and trusted widget catalog.
- Chunks 4/5 are now combined and implemented as the clickable Evening Resolver golden path.
- Root `/` is now a simpler COS.ai home screen with compact notification center and one CTA: `Simulate evening collision`.
- `/evening` is the demo route with stages `collision -> resolver -> final`.
- `POST /api/cos/widget-plan` is the minimal Gemini-backed widget planner boundary. It validates allowlisted structured output and falls back visibly when no key or invalid output exists.
- The local environment now uses Vertex Express mode with redacted `GOOGLE_API_KEY`, `GEMINI_MODEL=gemini-2.5-flash-lite`, and `GOOGLE_GENAI_USE_VERTEXAI=true` in ignored `app/.env`.
- `POST /api/cos/widget-plan` now returns a live Gemini plan through Vertex Express.
- `npx tsc --noEmit` now passes after narrow type fixes in the existing A2UI renderer and bar chart scaffold files.
- Root `/` is now a three-persona launch surface for Ignat, George, and Marta.
- `/evening` remains the stable Ignat gym/protein/PSV evening resolver route.
- `/george` is now a Gemini-planned finance/news route. It generates a morning market briefing first, then generates a chart-heavy stock overview after George clicks `Yes, open overview`.
- `/marta` is now a compact large-text household/care route to prove persona-specific UI shape without adding complexity.
- `POST /api/cos/widget-plan` now accepts `{ personaId, stage }` for `ignat`, `george`, and `marta` while keeping the existing Ignat flow backwards-compatible.
- High-contrast personalization is de-emphasized for this demo; large text remains useful and visible for Marta/elderly readability.
- Home `/` has been tightened for demo reliability: George/Marta/Ignat persona links now appear in the notification panel and hero card, and lower idle widgets were removed from the root launch surface so George is visible without hunting.

## Current Implementation State

- Root git repo exists.
- Main app scaffold exists in `app/`.
- Python LangGraph agent exists in `app/agent/`.
- MCP Apps starter exists in `tools/mcp-app/`.
- A2UI schemas are cached in `schemas/a2ui/`.
- Protocol/tool/event docs are cached in `docs/`.
- Reference repos are cloned in ignored `reference_cache/`.
- A2UI validator exists at `app/scripts/validate-a2ui.mjs`.
- Playwright DOM/ARIA audit utility exists at `app/scripts/ui-audit.mjs`.
- Layered agent memory system exists: `AGENTS.md`, `CLAUDE.md`, `WORKFLOWS.md`, and `docs/agent/*`.
- Code documentation home exists at `docs/code/`.
- Single canonical Google/Gemini note exists at `docs/google/README.md`.
- `SKILLS.md` was renamed to `WORKFLOWS.md` to avoid confusion with formal Codex skills.
- Stale scaffold-specific `app/CLAUDE.md` was replaced with a short pointer to root instructions.
- Codex skill recommendations are documented in `docs/agent/CODEX-SKILLS.md`; `playwright` is installed at `/Users/_iggnat_/.codex/skills/playwright`.
- Useful external repo links and takeaways are documented in `docs/agent/GITHUB-REPOS.md`.
- A copy/paste ChatGPT Pro context prompt exists at `docs/agent/CHATGPT-PRO-PROMPT.md`.
- First-party mcp-use, MCP Apps, MCP-UI, and OpenAI Apps SDK docs are cached under `docs/tools/mcp-use/`, `docs/protocols/mcp-apps/`, `docs/tools/mcp-ui/`, and `docs/tools/openai-apps-sdk/`.
- First-party Daytona docs are cached under `docs/tools/daytona/`; Daytona CLI `v0.173.0` is installed at `/opt/homebrew/bin/daytona`.
- First-party LangChain/LangGraph docs are cached under `docs/tools/langchain/`.
- First-party CopilotKit docs are cached under `docs/tools/copilotkit/`.
- First-party A2A docs and SDK notes are cached under `docs/protocols/a2a/`.
- First-party Google ADK docs are cached under `docs/tools/google-adk/`.
- Main app now includes current partner JS packages for A2A, Daytona, LangChain/LangGraph, CopilotKit `1.57.1`, and Gemini.
- Python agent now includes `google-adk`, `a2a-sdk`, `daytona`, and `daytona-sdk`.
- COS.ai project specifics and action chunks are documented in `docs/agent/PROJECT-SPECIFICS.md` and `docs/agent/ACTION-CHUNKS.md`.
- COS.ai UI design rules are documented in `DESIGN.md` and `docs/agent/UI-DESIGN-SYSTEM.md`.
- `app/src/app/page.tsx` renders the Chunk 1 COS wall shell.
- `app/src/components/cos/cos-wall-shell.tsx` contains the deterministic COS.ai brand/mission shell.
- `app/src/components/cos/core-widgets.tsx` contains the trusted COS widget catalog for the idle dashboard.
- `app/src/components/cos/resolver-widgets.tsx` contains trusted resolver widgets: meal choices, lighter workout, ticket watch, landlord email approval, car invoice snooze, and final plan.
- `app/src/components/cos/cos-evening-flow.tsx` contains the local state machine for `/evening`.
- `app/src/components/cos/george-flow.tsx` contains the local state machine for `/george`, including briefing generation and stock-overview generation.
- `app/src/components/cos/marta-flow.tsx` contains the local state machine for `/marta`.
- `app/src/components/cos/persona-widgets.tsx` contains trusted persona widgets for George's market/news/charts and Marta's large-text care surface.
- `app/src/lib/cos/dashboard-model.ts` maps deterministic feeds into serializable widget props for trusted React rendering.
- `app/src/lib/cos/resolver-model.ts` maps deterministic feeds into resolver widget props, notification events, final-plan lines, fallback widget plans, and the Gemini planner prompt.
- `app/src/lib/cos/persona-model.ts` contains deterministic persona data, trusted persona widget allowlists, fallback plans, Zod validation, and Gemini planner prompts for George and Marta.
- `app/src/app/api/cos/widget-plan/route.ts` calls Gemini structured output through Vertex Express, full Vertex project/location auth, or Developer API fallback. It returns a safe fallback plan on missing auth, failed calls, invalid JSON, or schema failure.
- `app/src/app/evening/page.tsx` renders the new evening resolver route.
- `app/src/app/george/page.tsx` renders the George finance/news route.
- `app/src/app/marta/page.tsx` renders the Marta large-text care route.
- `docs/code/cos-wall-shell.md` documents the root shell component, decisions, verification, and next liabilities.
- `docs/code/evening-resolver-flow.md` documents the new route, API boundary, state model, interactions, and verification path.
- `docs/code/multi-persona-genui.md` documents the multi-persona planner/data/widgets and the George/Marta demo flows.
- `app/src/app/globals.css` includes COS Ambient Glass tokens used by the shell.
- `app/src/lib/cos/evening-scenario.json` is the single deterministic scenario source of truth for the demo household.
- `app/src/lib/cos/fake-household-data.ts` exposes typed feed accessors for calendar, health, macros, pantry, inbox, car ledger, football tickets, user rules, UI preferences, and all feeds.
- `app/scripts/check-cos-fixtures.mjs` validates the golden-path fixture values.
- `app/package.json` includes `npm run check:cos-fixtures`.
- `docs/code/fake-household-data.md` documents the fake data contract.
- `docs/code/cos-widget-catalog.md` documents the Stitch-guided widget catalog, safe composition boundary, and future liabilities.

## Last Passing Checks

Run at 2026-05-09 14:35 Europe/Amsterdam:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build` passed after partner package additions.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm audit --omit=dev` passed with 0 vulnerabilities after partner package additions.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm ls --depth=0` passed after partner package additions.
- `cd tools/mcp-app && PATH=/opt/homebrew/bin:$PATH npm run build` passed.
- `cd tools/mcp-app && PATH=/opt/homebrew/bin:$PATH npm audit --omit=dev` passed with 0 vulnerabilities.
- `cd tools/mcp-app && PATH=/opt/homebrew/bin:$PATH npm ls --depth=0` passed.
- `cd app/agent && UV_CACHE_DIR=/private/tmp/uv-cache uv run python -c "import copilotkit, langgraph, langchain, google.genai, google.adk, mcp_use, daytona, daytona_sdk, a2a, jsonschema; print('python agent imports ok')"` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH node -e "Promise.all([import('@daytona/sdk'), import('@daytonaio/sdk'), import('@langchain/google'), import('@langchain/google-genai'), import('@a2a-js/sdk'), import('@copilotkit/react-core')]).then(()=>console.log('js partner imports ok'))"` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run validate:a2ui -- ../reference_cache/A2UI/specification/v0_9/test/cases/contact_form_example.jsonl` passed.
- `daytona version` passed with `Daytona CLI version v0.173.0`.
- `cd app/agent && uv run adk --help` passed. ADK is available through `uv run`, not as a global shell command.
- `/Users/_iggnat_/.codex/skills/playwright/scripts/playwright_cli.sh --help` passed after setting executable permission on the installed wrapper.
- `cd tools/mcp-app && PATH=/opt/homebrew/bin:$PATH npm run build` passed after MCP package additions.
- `cd tools/mcp-app && PATH=/opt/homebrew/bin:$PATH npm audit --omit=dev` passed with 0 vulnerabilities after MCP package additions.
- `cd app/agent && UV_CACHE_DIR=/private/tmp/uv-cache uv run python -c "import mcp_use; print('python mcp-use import ok')"` passed.

Run at 2026-05-09 15:57 Europe/Amsterdam:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build` passed after the COS.ai shell implementation.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000` passed for the COS.ai root shell. Required body text and page title are present; no chat input is visible. In dev, only the Next dev-tools button remains interactive.
- Playwright visual/geometry check passed at `1512x982`, `1440x1000`, and `1920x1080` with no horizontal overflow and no chat input. `1024x768` remains vertically scrollable, which is acceptable for tablet-size fallback at this stage.

Run at 2026-05-09 16:12 Europe/Amsterdam:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run check:cos-fixtures` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build` passed after wiring the shell to the fake data layer.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000` passed. Root still shows required Chunk 1 text, no chat input, and all fake source badges.
- Playwright geometry check passed at `1512x982`, `1440x1000`, and `1920x1080` with no horizontal overflow and no chat input. `1024x768` remains vertically scrollable.

Run at 2026-05-09 16:48 Europe/Amsterdam:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run check:cos-fixtures` passed after adding explicit dinner-not-planned and meal option fixture values.
- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build` passed after the Stitch-guided widget catalog implementation.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000` passed. Root shows COS.ai, all required scenario facts, source/rule/audit cues, no primary chat input, and preference controls.
- Playwright browser check passed at `1512x982`, `1440x1000`, and `1024x768`: required text visible, no chat input, no horizontal overflow, amber accent toggle changes CSS variable, focus mode toggles, and approval preview writes an audit note. Wide viewports remain vertically scrollable by roughly one dashboard page; no horizontal overflow was detected.

Run at 2026-05-09 17:06 Europe/Amsterdam:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run check:cos-fixtures` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit` passed after rebuilding `.next` route types.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build` passed. Routes now include `/`, `/evening`, `/api/copilotkit/[[...slug]]`, and `/api/cos/widget-plan`.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000` passed. Root shows simple COS.ai home, compact notification center, one CTA, source/rule cues, no chat input, and no idle audit ribbon.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/evening` passed. Collision screen shows the event, fake data summary, rules, and `Generate resolver surface`.
- Browser/in-app flow passed: `/` -> `/evening`, generated resolver surface, fallback plan labeled because no Gemini key is configured, all required choices/approvals, preference toggles, and final plan receipts.
- Headless Playwright golden path passed at `1440x1000` with no horizontal overflow on collision, resolver, or final stages.
- Headless Playwright tablet check passed at `1024x900` for home and collision stages with no horizontal overflow.

Run at 2026-05-09 17:11 Europe/Amsterdam:

- `app/.env` was updated with redacted `GEMINI_API_KEY`, `GOOGLE_API_KEY`, and `GEMINI_MODEL=gemini-2.5-flash`.
- `POST /api/cos/widget-plan` reads the key, attempts Gemini, and currently returns fallback with Google `PERMISSION_DENIED`.
- Root cause from Google: `generativelanguage.googleapis.com` is disabled for project `123869497432`. Enable the Gemini API for that project and retry after propagation.

Run at 2026-05-09 17:15 Europe/Amsterdam:

- `app/.env` was corrected for Vertex Express mode: redacted `GOOGLE_API_KEY`, `GEMINI_MODEL=gemini-2.5-flash`, and `GOOGLE_GENAI_USE_VERTEXAI=true`.
- Direct SDK test with `new GoogleGenAI({ vertexai: true, apiKey })` returned `ok`.
- `POST /api/cos/widget-plan` returned `source: "gemini"` and `generatedBy: "vertex-express:gemini-2.5-flash"`.
- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build` passed.
- Headless Playwright check passed for `/ -> /evening -> Generate resolver surface` with live Gemini planner output and no horizontal overflow.

Run at 2026-05-09 17:42 Europe/Amsterdam:

- Default planner model changed to `gemini-2.5-flash-lite` in code, `app/.env.example`, and ignored local `app/.env`.
- Live Gemini API checks passed for:
  - `POST /api/cos/widget-plan` with `{ "personaId": "george", "stage": "briefing" }`.
  - `POST /api/cos/widget-plan` with `{ "personaId": "george", "stage": "stockOverview" }`.
  - `POST /api/cos/widget-plan` with `{ "personaId": "marta", "stage": "care" }`.
- All three returned `source: "gemini"` and `generatedBy: "vertex-express:gemini-2.5-flash-lite"`.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run check:cos-fixtures` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build` passed. Routes now include `/`, `/evening`, `/george`, `/marta`, `/api/cos/widget-plan`, and `/api/copilotkit/[[...slug]]`.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000` passed for the three-persona launcher.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/george` passed for the finance briefing with `Yes, open overview`.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/marta` passed for the large-text care surface.
- Headless Playwright golden path passed: home shows all three personas; Ignat `/evening` still reaches final plan; George `/george` opens generated stock overview charts for ASML/NVDA/ADYEN; Marta `/marta` renders large-text care UI; no horizontal overflow on tested routes.
- Note: exact Gemini-generated button copy can vary. Playwright checks should use stable intent patterns such as `/lighter workout/i`, `/ticket watch/i`, `/landlord email|approve draft/i`, and `/car invoice|snooze/i`.

Run at 2026-05-09 17:48 Europe/Amsterdam:

- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000` passed.
- Playwright confirmed the George quick link is visible and clickable from `/` at `1440x1000`, `1024x900`, and `390x844`, with no horizontal overflow.

Run at 2026-05-09 18:05 Europe/Amsterdam:

- Product UI copy was tightened so visible surfaces read like a real product, not a protocol demo.
- Removed user-facing labels such as `Demo mode`, `Generated by Vertex`, `Large-text`, `trusted catalog`, and explicit rules/policy callouts from the main routes.
- Internal safety constraints remain in the planner prompts and data model; they are no longer shown as product copy.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit` passed after the build regenerated Next route types.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/george` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/marta` passed.
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/evening` passed.
- Playwright confirmed the home -> George -> stock overview path still works and has no horizontal overflow.

## Next 3 Actions

1. Rehearse the live route sequence: `/` persona launcher, Ignat `/evening` golden path, George `/george` stock overview, quick Marta contrast.
2. Tighten any final copy/layout issues found during rehearsal without changing architecture.
3. If time remains, wire the same trusted widget-plan shape into CopilotKit/LangGraph or A2UI so the generated UI proof has an agent-runtime layer beyond the API planner.

## Blockers

- No current Gemini API blocker. Vertex Express API key is present in ignored `app/.env` and live model-backed generation works.
- For Gemini, default model is `gemini-2.5-flash-lite`. If Vertex or Developer API calls fail, `/api/cos/widget-plan` intentionally returns a visible deterministic fallback.
- For Daytona, set `DAYTONA_API_KEY` or run `daytona login` only if we use sandboxes.
- Product scope collisions should be resolved against `PROJECT-SPECIFICS.md` and `ACTION-CHUNKS.md`. Ask the user before adding paid APIs or changing the stack.
- Design/package collisions should be resolved against `DESIGN.md` and `UI-DESIGN-SYSTEM.md`. Do not add Motion/Magic UI/Tremor/Stitch MCP or cloud deployment without explicit user approval.
- Venue details are RSVP-gated and not stored here.

## Update Triggers

Update this file after every milestone: setup changes, architecture decisions, successful demo checkpoints, important debugging discoveries, or verification-status changes.
