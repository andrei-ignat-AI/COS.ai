# Google And Gemini

This is the single canonical Google/Gemini project note. Read this before implementing Gemini calls or model-facing schemas.

Default target model: `gemini-2.5-flash`.

Reason: official Google model docs describe Gemini 2.5 Flash as a strong price-performance model for low-latency, high-volume tasks that require reasoning. It supports function calling, structured outputs, thinking, search grounding, URL context, code execution, caching, batch API, and file search.

## Installed Packages

JavaScript:

- `@google/genai` `^2.0.1`
- `@ai-sdk/google` `^3.0.71`
- `@langchain/google-genai` `^2.1.30`
- `zod-to-json-schema` `^3.25.2`
- `zod` `^3.23.8`

Python:

- `google-genai>=1.75.0`
- `langchain-google-genai>=4.2.2`

No additional package is currently required for basic Gemini 2.5 Flash text generation, structured output, or function calling.

## Environment

Use these variables in `app/.env`:

```bash
GEMINI_API_KEY=
GOOGLE_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
```

`GEMINI_API_KEY` is the canonical Google AI Studio key name in Google docs. `GOOGLE_API_KEY` stays available for libraries that expect it.

## Recommended Pattern

- Prefer structured outputs for model-to-app contracts.
- Use Zod schemas in TypeScript and convert them with `zod-to-json-schema`.
- Keep schemas small and shallow; Google documents that very large or deeply nested schemas can be rejected.
- Use function calling for application actions, but remember the app executes functions, not the model.
- For A2UI generation, have Gemini produce a constrained intermediate object or A2UI message list, then validate with `npm run validate:a2ui`.
- Use thinking only when it improves reliability. Keep latency in mind for live demos.

## Cached Official Sources

These HTML files are cached official Google docs for local lookup:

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

## Current Assessment

Nothing else needs to be installed right now for Gemini 2.5 Flash. Missing runtime requirement is API keys in `app/.env`.
