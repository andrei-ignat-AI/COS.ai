# Verification

Run the relevant checks before claiming work is done. For UI work, also use browser/Playwright verification.

## Node Version

Prefer Homebrew Node 24:

```bash
PATH=/opt/homebrew/bin:$PATH node --version
PATH=/opt/homebrew/bin:$PATH npm --version
```

Expected:

- Node `v24.9.0`
- npm `11.6.0`

## Main App

Build:

```bash
cd app
PATH=/opt/homebrew/bin:$PATH npm run build
```

Expected: Next.js build succeeds.

Production audit:

```bash
cd app
PATH=/opt/homebrew/bin:$PATH npm audit --omit=dev
```

Expected: `found 0 vulnerabilities`.

A2UI schema validation:

```bash
cd app
PATH=/opt/homebrew/bin:$PATH npm run validate:a2ui -- ../reference_cache/A2UI/specification/v0_9/test/cases/contact_form_example.jsonl
```

Expected: `A2UI validation passed`.

## Python Agent

Import smoke test:

```bash
cd app/agent
uv run python -c "import copilotkit, langgraph, langchain, google.genai, google.adk, mcp_use, daytona, daytona_sdk, a2a, jsonschema; print('python agent imports ok')"
```

Expected: `python agent imports ok`.

If the uv home cache is blocked by sandbox permissions, use:

```bash
cd app/agent
UV_CACHE_DIR=/private/tmp/uv-cache uv run python -c "import copilotkit, langgraph, langchain, google.genai, google.adk, mcp_use, daytona, daytona_sdk, a2a, jsonschema; print('python agent imports ok')"
```

If `mcp-use` telemetry logs, set `MCP_USE_ANONYMIZED_TELEMETRY=false` in the environment or `.env`.

## JavaScript Partner Imports

Use after partner package changes:

```bash
cd app
PATH=/opt/homebrew/bin:$PATH node -e "Promise.all([import('@daytona/sdk'), import('@daytonaio/sdk'), import('@langchain/google'), import('@langchain/google-genai'), import('@a2a-js/sdk'), import('@copilotkit/react-core')]).then(()=>console.log('js partner imports ok'))"
```

Expected: `js partner imports ok`.

## Daytona CLI

Use if the demo may use Daytona:

```bash
daytona version
```

Expected: `Daytona CLI version v0.173.0`.

## Google ADK CLI

ADK is installed inside the Python agent `uv` environment, not globally:

```bash
cd app/agent
uv run adk --help
```

Expected: help output with commands such as `api_server`, `create`, `run`, and `web`.

## MCP App

Build and typecheck:

```bash
cd tools/mcp-app
PATH=/opt/homebrew/bin:$PATH npm run build
```

Expected: widget build, TypeScript build, and type check all pass.

Production audit:

```bash
cd tools/mcp-app
PATH=/opt/homebrew/bin:$PATH npm audit --omit=dev
```

Expected: `found 0 vulnerabilities`.

## UI Audit

Use when a dev server is running:

```bash
cd app
PATH=/opt/homebrew/bin:$PATH npm run dev
```

Then in another shell:

```bash
cd app
PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000
PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/evening
```

Expected: JSON report with body text, interactive elements, and ARIA snapshot. Inspect for missing text, hidden controls, inaccessible buttons, or obviously wrong state.

For visual polish, use the in-app browser or screenshots in addition to DOM/ARIA output.

## COS.ai Visual QA

Use after every meaningful UI chunk.

Check manually in browser or with Playwright:

- screen reads as COS.ai wall OS, not chat app;
- `COS.ai` and `Chief Operating System` are visible on the shell;
- key cards are readable at tablet/wall distance;
- no text clips, overlaps, or escapes cards;
- buttons are large and clickable;
- source badges and rule pills are visible;
- approval controls are obvious;
- notification center records audit events after actions;
- large text + relaxed density mode still fits;
- high contrast mode still communicates status without relying on color alone.

Preferred demo path once built:

```text
1. Load COS.ai home screen
2. Click Simulate evening collision
3. Click Generate resolver surface
4. Select meal
5. Select lighter workout
6. Arm ticket watch
7. Approve email
8. Snooze car bill
9. Toggle large text/high contrast
10. Finalize plan
```

Expected: no console errors, all key cards visible, all buttons clickable, final plan visible, notification center contains expected events. If no Gemini key is configured, the resolver should visibly label the deterministic fallback plan.

## Local Deployment Gate

Default hackathon deployment is local laptop unless the user explicitly chooses cloud or tunnel.

Local demo:

```bash
cd app
PATH=/opt/homebrew/bin:$PATH npm run dev
```

Production confidence gate:

```bash
cd app
PATH=/opt/homebrew/bin:$PATH npm run build
```

Do not assume Vercel/static hosting is enough: the current app includes a Next UI plus Python LangGraph agent. If a public URL is required, decide explicitly between local tunnel, separately hosted UI/backend, or simplified static demo.

## Final Demo Gate

Before recording/submitting:

- Main app starts locally.
- User can trigger generated UI.
- Generated UI requires interaction beyond chat.
- COS.ai visual QA passes.
- Presenter can complete the no-typing demo path.
- A2UI payloads validate if A2UI is used.
- UI has been checked in browser/Playwright.
- Build and audit checks still pass or any skipped check is documented in `docs/agent/STATUS.md`.
