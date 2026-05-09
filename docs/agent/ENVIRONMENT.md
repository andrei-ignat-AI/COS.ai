# Environment

Last updated: 2026-05-09 17:37 Europe/Amsterdam.

This file records what is installed, where it lives, why it exists, and how to use it together.

## Root Workspace

Path: `/Users/_iggnat_/Desktop/hackathonGoogle`

Important root files:

- `.node-version`: pins the workspace intention to Node `24.9.0`.
- `.envrc`: adds `/opt/homebrew/bin` for shells that use direnv.
- `.gitignore`: ignores caches, build output, virtualenvs, and heavyweight reference clones.
- `AGENTS.md`: cross-agent instructions.
- `CLAUDE.md`: Claude compatibility shim.
- `DESIGN.md`: concise COS.ai design charter.
- `WORKFLOWS.md`: repeatable project workflows.
- `docs/code/`: implementation notes for components, scripts, and subsystems we write.

Important caveats:

- Default shell may pick `/usr/local/bin/node` v22.20.0. Prefer `PATH=/opt/homebrew/bin:$PATH` for commands that use Node/npm.
- Homebrew Node is `/opt/homebrew/bin/node` v24.9.0 with npm 11.6.0.
- Project `.npmrc` files use local `.npm-cache` because the global npm cache in the home directory had permission/corruption errors.

## Codex User Skills

Path: `/Users/_iggnat_/.codex/skills/playwright`

Installed:

- `playwright`: curated OpenAI skill for terminal-driven browser automation with Playwright CLI.

Verified: `/Users/_iggnat_/.codex/skills/playwright/scripts/playwright_cli.sh --help` passes after setting executable permission.

Usage:

```bash
export CODEX_HOME="${CODEX_HOME:-$HOME/.codex}"
export PWCLI="$CODEX_HOME/skills/playwright/scripts/playwright_cli.sh"
"$PWCLI" open http://localhost:3000
"$PWCLI" snapshot
```

Note: installed skills may require restarting Codex before they appear in the active skill list for a session.

## Main App

Path: `app/`

Scaffolded with:

```bash
npx copilotkit@latest init --framework a2ui --name app
```

Role: primary hackathon app. It combines Next.js UI, CopilotKit, A2UI renderer, and a Python LangGraph agent.

Key scripts:

- `npm run dev`: starts UI and agent together.
- `npm run dev:ui`: starts Next only.
- `npm run dev:agent`: starts LangGraph agent only.
- `npm run build`: builds the Next app.
- `npm run validate:a2ui -- <file>`: validates A2UI JSON/JSONL against local schemas.
- `npm run audit:ui -- <url>`: Playwright DOM/ARIA audit of a running UI.

Key JS dependencies verified with `npm ls --depth=0`:

- Next.js `16.2.6`
- React `19.2.5`, React DOM `19.2.5`
- Tailwind `4.2.4`, `@tailwindcss/postcss` `4.2.4`
- CopilotKit packages `1.57.1`: `@copilotkit/a2ui-renderer`, `@copilotkit/react-core`, `@copilotkit/react-ui`, `@copilotkit/runtime`, `@copilotkit/shared`
- Google/Gemini: `@google/genai` `2.0.1`, `@ai-sdk/google` `3.0.71`, `@langchain/google-genai` `2.1.30`, `@langchain/google` `0.1.11`
- Agent/framework: `langchain` `1.4.0`, `@langchain/core` `1.1.45`, `@langchain/langgraph` `1.3.0`, `@langchain/langgraph-sdk` `1.9.1`, `hono` `4.12.18`
- A2A: `@a2a-js/sdk` `0.3.13`
- MCP/UI: `@modelcontextprotocol/sdk` `1.29.0`, `@mcp-ui/client` `7.1.0`
- Optional sandbox: `@daytona/sdk` `0.173.0`, `@daytonaio/sdk` `0.173.0`
- UI/tools: `lucide-react`, Radix checkbox/label/separator, `recharts`, `react-rnd`, `react18-json-view`, `zod` `3.25.76`, `zod-to-json-schema` `3.25.2`
- Verification: `@playwright/test` `^1.59.1`, `@playwright/mcp` `^0.0.75`, `ajv` `^8.20.0`, `ajv-formats` `^3.0.1`

Intentional non-install:

- `@google/adk` is not installed in `app/` because it brings a Zod 4-oriented dependency tree while the main CopilotKit app uses Zod 3. If needed, create an isolated `tools/adk-*` workspace.

Security overrides:

- `postcss` `^8.5.10`
- `prismjs` `^1.30.0`

## Python Agent

Path: `app/agent/`

Role: LangGraph agent runtime used by the CopilotKit app.

Dependency manager: `uv`

Key Python dependencies from `app/agent/pyproject.toml`:

- `langchain==1.2.15`
- `langgraph==1.1.6`
- `langsmith==0.7.33`
- `openai==1.109.1`
- `langchain-openai==1.1.9`
- `langchain-anthropic==1.4.1`
- `copilotkit==0.1.87`
- `langgraph-cli[inmem]==0.4.21`
- `langgraph-api==0.7.101`
- `fastapi`, `uvicorn`, `python-dotenv`
- `google-genai>=1.75.0`
- `google-adk>=1.33.0`
- `langchain-google-genai>=4.2.2`
- `mcp-use>=1.7.0`
- `daytona>=0.173.0`
- `daytona-sdk>=0.173.0`
- `a2a-sdk>=1.0.2`
- `jsonschema>=4.26.0`

Current resolved top-level versions include `google-adk==1.33.0`, `a2a-sdk==1.0.2`, `daytona==0.173.0`, and `daytona-sdk==0.173.0`.

Notes:

- `mcp-use` logs anonymized telemetry unless `MCP_USE_ANONYMIZED_TELEMETRY=false` is set.
- `google-adk` adds a larger Google Cloud/observability dependency tree and currently resolves `starlette==0.52.1`; keep FastAPI import checks in the smoke test.

## MCP Apps Starter

Path: `tools/mcp-app/`

Scaffolded with:

```bash
create-mcp-use-app mcp-app --template mcp-apps
```

Role: isolated MCP Apps starter for ChatGPT/Claude-style embedded widgets and MCP server experiments.

Key scripts:

- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run deploy`

Key dependencies:

- `mcp-use` latest, installed as `1.27.0`
- `@modelcontextprotocol/ext-apps` `^1.7.1`, installed as `1.7.1`
- `@mcp-ui/server` `^6.1.0`, installed as `6.1.0`
- `@openai/apps-sdk-ui` `^0.2.1`, installed as `0.2.2`
- React `^19.2.4`, React DOM `^19.2.4`
- React Router `^7.13.0`
- Tailwind `^4.2.0`
- TypeScript `^5.9.3`
- Zod `4.3.5`

Security override:

- `lodash` `^4.18.1`, overriding `@openai/apps-sdk-ui`'s older lodash dependency.

## Schemas And Docs

Committed local schemas:

- `schemas/a2ui/v0_8/`
- `schemas/a2ui/v0_9/`
- `schemas/a2ui/v0_10/`

Preferred hackathon schema version: `v0_9`.

Saved docs:

- `docs/hackathon/`: event pages and handbook.
- `docs/protocols/`: A2UI, AG-UI, CopilotKit, MCP Apps, generative UI PDFs/pages.
- `docs/protocols/a2a/`: A2A protocol and SDK docs.
- `docs/tools/`: Playwright MCP, LangChain, Daytona, Google ADK, CopilotKit, Manufact/mcp-use, MCP-UI, and OpenAI Apps SDK docs.
- `docs/agent/PARTNER-TOOLS.md`: installed partner stack and use-when matrix.
- `docs/agent/WIDGET-STRATEGY.md`: how to design model-selectable custom widgets.
- `docs/agent/UI-DESIGN-SYSTEM.md`: COS.ai UI design, trusted widget catalog, visual QA, and deployment guidance.
- `docs/agent/MCP-APPS-MANUFACT.md`: local first-party MCP Apps / Manufact / mcp-use setup summary.
- `docs/google/README.md`: single canonical Google/Gemini/A2UI/A2A/ADK project note.
- `docs/google/*.html`: cached official Google/Gemini/Gemma docs for models, quickstart, API keys, text generation, structured output, function calling, thinking, rate limits, troubleshooting, and Gemma 4.

Gemini defaults:

- Preferred model for the product path: `gemini-2.5-flash-lite`.
- `app/.env.example` includes `GEMINI_MODEL=gemini-2.5-flash-lite`, `GOOGLE_GENAI_USE_VERTEXAI`, `GOOGLE_CLOUD_PROJECT`, and `GOOGLE_CLOUD_LOCATION`.
- Local `app/.env` currently uses Vertex Express mode: redacted `GOOGLE_API_KEY`, `GEMINI_MODEL=gemini-2.5-flash-lite`, and `GOOGLE_GENAI_USE_VERTEXAI=true`.
- `POST /api/cos/widget-plan` supports Vertex Express API key auth, full Vertex project/location auth, and Gemini Developer API fallback. It now accepts persona-aware requests for Ignat, George, and Marta while preserving the original Ignat resolver path.
- Vertex Express has been verified locally: the planner returns `source: "gemini"` and `generatedBy: "vertex-express:gemini-2.5-flash-lite"`.
- See `docs/google/README.md` before implementing Gemini calls.
- No additional Gemini packages are currently needed; JS and Python Gemini SDK imports pass.

Google ADK:

- Python package `google-adk==1.33.0` is installed in `app/agent/`.
- CLI usage is `cd app/agent && uv run adk --help`; `adk` is not installed globally.
- Official docs are cached under `docs/tools/google-adk/`.
- Use ADK for optional Google-native A2UI/A2A/MCP experiments, not as the default main app rewrite.

Daytona:

- CLI installed manually at `/opt/homebrew/bin/daytona`, version `v0.173.0`.
- Homebrew install was skipped after outdated Xcode Command Line Tools blocked `brew install daytonaio/cli/daytona`.
- Official docs are cached under `docs/tools/daytona/`.

Ignored reference clones:

- `reference_cache/A2UI`
- `reference_cache/copilotkit-generative-ui`
- `reference_cache/mcp-use`

These are local lookup/reference material and are intentionally not tracked.

## Last Verified Health

Last checked: 2026-05-09 17:15 Europe/Amsterdam.

- Main app build: passing.
- Main app production audit: 0 vulnerabilities.
- MCP app build/typecheck: passing.
- MCP app production audit: 0 vulnerabilities.
- Python agent import smoke test with CopilotKit, LangGraph, Google GenAI, Google ADK, mcp-use, Daytona, A2A, and JSON Schema: passing.
- JavaScript partner import smoke test with Daytona, LangChain, A2A, and CopilotKit: passing.
- A2UI v0.9 validation against official contact form JSONL test: passing.
