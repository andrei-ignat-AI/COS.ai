# Google Stack

This is the single canonical Google project note. Read this before implementing Gemini calls, A2UI payloads, A2A services, or Google ADK experiments.

## Default Model

Default target model: `gemini-2.5-flash`.

Reason: official Google model docs describe Gemini 2.5 Flash as a strong price-performance model for low-latency, high-volume tasks that require reasoning. It supports function calling, structured outputs, thinking, search grounding, URL context, code execution, caching, batch API, and file search.

## Installed Packages

JavaScript:

- `@google/genai` `^2.0.1`
- `@ai-sdk/google` `^3.0.71`
- `@langchain/google-genai` `^2.1.30`
- `@langchain/google` `^0.1.11`
- `@a2a-js/sdk` `^0.3.13`
- `zod-to-json-schema` `^3.25.2`
- `zod` `^3.23.8`

Python:

- `google-genai>=1.75.0`
- `google-adk>=1.33.0`
- `langchain-google-genai>=4.2.2`
- `a2a-sdk>=1.0.2`

No additional package is currently required for basic Gemini 2.5 Flash text generation, structured output, or function calling.

Intentional non-install:

- `@google/adk` is not installed in `app/` because it pulls a Zod 4-oriented dependency tree. The main app is CopilotKit/Zod 3. If TypeScript ADK is needed, create an isolated `tools/adk-*` workspace.

## Environment

Use these variables in `app/.env`:

```bash
GEMINI_API_KEY=
GOOGLE_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
DAYTONA_API_KEY=
```

`GEMINI_API_KEY` is the canonical Google AI Studio key name in Google docs. `GOOGLE_API_KEY` stays available for libraries that expect it.

## Protocols And Frameworks

### A2UI

A2UI is the primary declarative UI protocol for the hackathon. Use v0.9 unless a dependency requires another version.

Local sources:

- `schemas/a2ui/v0_9/`
- `docs/protocols/a2ui-v0.9-spec.html`
- `reference_cache/A2UI/specification/v0_9/`

### A2A

A2A is for agent-to-agent/service communication. It is useful when the main agent needs to call a specialist agent, not for rendering UI directly.

Local sources:

- `docs/protocols/a2a/`
- `@a2a-js/sdk@0.3.13`
- `a2a-sdk==1.0.2`

### Google ADK

ADK is installed on the Python side for Google-native agent experiments, A2A exposure/consumption, and MCP/A2UI/AG-UI integration references.

Local sources:

- `docs/tools/google-adk/`
- `google-adk==1.33.0`
- CLI usage: `cd app/agent && uv run adk --help`

Use it as an optional path. Do not rewrite the main LangGraph/CopilotKit flow unless the idea clearly benefits.

## Recommended Pattern

- Prefer structured outputs for model-to-app contracts.
- Use Zod schemas in TypeScript and convert them with `zod-to-json-schema`.
- Keep schemas small and shallow; Google documents that very large or deeply nested schemas can be rejected.
- Use function calling for application actions, but remember the app executes functions, not the model.
- For A2UI generation, have Gemini produce a constrained intermediate object or A2UI message list, then validate with `npm run validate:a2ui`.
- Use thinking only when it improves reliability. Keep latency in mind for live demos.
- Use ADK for a narrow secondary service or A2A demo, not as the main app framework by default.

## Cached Official Sources

These files are cached official Google docs for local lookup:

- `docs/google/gemini-models.html`
- `docs/google/gemini-quickstart.html`
- `docs/google/gemini-api-key.html`
- `docs/google/gemini-text-generation.html`
- `docs/google/gemini-structured-output.html`
- `docs/google/gemini-function-calling.html`
- `docs/google/gemini-thinking.html`
- `docs/google/gemini-rate-limits.html`
- `docs/google/gemini-troubleshooting.html`
- `docs/google/gemma-4.html`
- `docs/tools/google-adk/llms.txt`
- `docs/tools/google-adk/python-quickstart.md`
- `docs/tools/google-adk/typescript-quickstart.md`
- `docs/tools/google-adk/a2ui.md`
- `docs/tools/google-adk/ag-ui.md`
- `docs/tools/google-adk/a2a-intro.md`
- `docs/tools/google-adk/mcp-tools.md`
- `docs/protocols/a2a/`

## Current Assessment

Nothing else needs to be installed right now for Gemini 2.5 Flash, A2UI validation, A2A SDK usage, or Python ADK experiments. Missing runtime requirements are API keys in `app/.env` and optional Daytona login/API key if we use sandboxes.
