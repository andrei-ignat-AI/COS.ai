# Project Workflows

These are lightweight project recipes, not packaged Codex skills.

## COS.ai Chunk Execution

Use before any implementation work on the current product.

1. Read `docs/agent/PROJECT-SPECIFICS.md`.
2. Read `docs/agent/ACTION-CHUNKS.md`.
3. Read `DESIGN.md` and `docs/agent/UI-DESIGN-SYSTEM.md` before UI work.
4. Execute exactly one chunk at a time.
5. Do not introduce live APIs, MCP Apps, Daytona cloud, A2A services, TypeScript ADK, Motion/Magic UI/Tremor installs, Stitch MCP, or cloud deployment unless that chunk explicitly requires it or the user approves.
6. After a substantial chunk, update `docs/agent/STATUS.md`, add/update `docs/code/`, run focused verification, and commit.

Current next chunk: Chunk 1, Brand And Mission Shell.

## A2UI UI Generation

Use when building runtime-generated declarative UI.

1. Inspect `schemas/a2ui/v0_9/` before shaping payloads.
2. Prefer v0.9 for hackathon work unless a dependency clearly requires v0.8 or v0.10.
3. Use `schemas/a2ui/v0_9/basic_catalog.json` and `basic_catalog_rules.txt` for component options.
4. Validate JSON/JSONL:

```bash
cd app
npm run validate:a2ui -- <path-to-json-or-jsonl>
```

Relevant references:

- `docs/protocols/a2ui-v0.9-spec.html`
- `docs/protocols/a2ui-v0.9-evolution-guide.html`
- `reference_cache/A2UI/specification/v0_9/`
- `docs/agent/WIDGET-STRATEGY.md`

## Custom Widget Addition

Use when adding a small UI primitive the agent can choose/configure.

1. Read `docs/agent/WIDGET-STRATEGY.md`.
2. Add the trusted React component/renderer in the main app.
3. Keep props JSON-serializable and schema-constrained.
4. Add or update the matching A2UI definition/renderer if the widget is model-selectable.
5. Validate payloads and use Playwright/browser verification for rendered behavior.
6. Add a short note under `docs/code/`.

Relevant references:

- `app/src/app/declarative-generative-ui/definitions.ts`
- `app/src/app/declarative-generative-ui/renderers.tsx`
- `app/src/components/ui/`
- `docs/agent/PARTNER-TOOLS.md`

## Playwright UI Audit

Use after meaningful UI changes or before demo recording.

1. Start the app:

```bash
cd app
PATH=/opt/homebrew/bin:$PATH npm run dev
```

2. In another shell, capture DOM/interactive state:

```bash
cd app
npm run audit:ui -- http://localhost:3000
```

Use the output to catch missing text, hidden controls, broken roles, or obvious layout problems. Use screenshots or the in-app browser for visual polish checks.

Relevant references:

- `docs/tools/playwright-mcp.html`
- `docs/tools/playwright-mcp-snapshots.html`

## MCP App Path

Use only if the idea needs MCP Apps or ChatGPT/Claude-style embedded widgets.

Primary path: `tools/mcp-app/`

Commands:

```bash
cd tools/mcp-app
PATH=/opt/homebrew/bin:$PATH npm run dev
PATH=/opt/homebrew/bin:$PATH npm run build
```

Keep MCP dependencies isolated here because `mcp-use` uses Zod 4 while the CopilotKit app uses Zod 3.

Relevant references:

- `docs/tools/manufact-docs.html`
- `reference_cache/mcp-use/`

## Dependency Updates

Use only when a package is required for the demo or a security/build issue blocks work.

Rules:

- Prefer `PATH=/opt/homebrew/bin:$PATH npm ...` so Node 24.9.0 is used.
- Keep the main app and MCP starter dependency trees separate.
- Do not force npm peer conflicts unless there is no viable alternative.
- After any dependency change, run the relevant build and audit from `docs/agent/VERIFICATION.md`.
- Update `docs/agent/ENVIRONMENT.md` and `docs/agent/STATUS.md`.

## Component Or Script Documentation

Use whenever we add or substantially change code.

1. Create or update a note in `docs/code/`.
2. Include purpose, code path, design decisions, system connections, verification, and liabilities.
3. Keep the note concise enough to read during a sprint.

Template: `docs/code/README.md`

## Gemini 2.5 Flash Integration

Use when adding Gemini calls or model-facing schemas.

Rules:

- Read `docs/google/README.md`.
- Default to `gemini-2.5-flash`.
- Prefer structured outputs with small Zod schemas.
- Validate any A2UI payload after model generation.
- Do not install more Gemini packages unless the current SDKs fail a concrete need.

## Partner Tool Selection

Use before adding another framework or protocol boundary.

1. Read `docs/agent/PARTNER-TOOLS.md`.
2. Keep the default path as `app/` with CopilotKit + A2UI + LangGraph unless the idea clearly needs another path.
3. Use MCP Apps/mcp-use for embedded widgets, A2A for remote specialist agents, ADK for Google-native agent experiments, and Daytona for sandboxed execution.
4. After dependency changes, update `docs/agent/ENVIRONMENT.md`, `docs/agent/STATUS.md`, and run focused checks from `docs/agent/VERIFICATION.md`.

## Demo Submission Prep

Use near the end of the hackathon.

Checklist:

- Working code runs locally.
- UI is clearly impossible or pointless as plain chat.
- Demo shows prompt -> generated UI -> user interaction -> agent update/action.
- Record a 2-3 minute video.
- Prepare project name, one-sentence pitch, short description, public GitHub repo, protocols used, and team roles.

Reference: `docs/agent/HACKATHON-BRIEF.md`.
