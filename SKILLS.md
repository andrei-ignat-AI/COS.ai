# Project Workflows

These are lightweight project recipes, not packaged Codex skills.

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

- Read `docs/agent/GEMINI.md`.
- Default to `gemini-2.5-flash`.
- Prefer structured outputs with small Zod schemas.
- Validate any A2UI payload after model generation.
- Do not install more Gemini packages unless the current SDKs fail a concrete need.

Cached docs: `docs/google/`

## Demo Submission Prep

Use near the end of the hackathon.

Checklist:

- Working code runs locally.
- UI is clearly impossible or pointless as plain chat.
- Demo shows prompt -> generated UI -> user interaction -> agent update/action.
- Record a 2-3 minute video.
- Prepare project name, one-sentence pitch, short description, public GitHub repo, protocols used, and team roles.

Reference: `docs/agent/HACKATHON-BRIEF.md`.
