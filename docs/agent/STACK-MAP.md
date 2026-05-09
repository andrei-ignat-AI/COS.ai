# Stack Map

## One-Screen Mental Model

Primary path: `app/` renders a Next.js/CopilotKit UI, talks to `app/agent/`, and can render A2UI/AG-UI-driven interactive experiences.

Optional path: `tools/mcp-app/` is an isolated MCP Apps starter for embedded widget experiments.

Verification path: local schemas validate A2UI; Playwright audits rendered UI; builds/audits keep the environment sane.

## Protocols

### A2UI

A2UI is the declarative JSON protocol for agent-generated UI surfaces. Use it when the agent should output structured UI messages that a renderer can validate and display.

Local source of truth:

- `schemas/a2ui/v0_9/`
- `reference_cache/A2UI/specification/v0_9/`
- `docs/protocols/a2ui-v0.9-spec.html`

Use first for the hackathon unless the implementation clearly calls for something else.

### AG-UI And CopilotKit

AG-UI/CopilotKit provides the app integration layer for streaming agent interactions, frontend tools, and generative UI patterns. In this repo it is part of the scaffolded main app and Python agent flow.

Local source of truth:

- `app/package.json`
- `app/agent/pyproject.toml`
- `docs/protocols/ag-ui-generative-ui-specs.html`
- `docs/protocols/copilotkit-a2ui.html`
- `reference_cache/copilotkit-generative-ui/`

Use for the main user-facing prototype.

### MCP Apps

MCP Apps are for MCP servers that expose UI resources/widgets inside compatible clients. In this repo they are isolated under `tools/mcp-app/`.

Local source of truth:

- `tools/mcp-app/`
- `docs/agent/MCP-APPS-MANUFACT.md`
- `docs/protocols/mcp-apps/`
- `docs/tools/mcp-use/`
- `docs/tools/mcp-ui/`
- `docs/tools/openai-apps-sdk/`
- `docs/tools/manufact-docs.html`
- `reference_cache/mcp-use/`

Use only if the idea needs a ChatGPT/Claude/VS Code-style MCP widget or server integration.

## Directory Roles

- `app/`: primary Next.js + CopilotKit + A2UI demo app.
- `app/agent/`: Python LangGraph/CopilotKit agent backend.
- `app/scripts/validate-a2ui.mjs`: A2UI JSON/JSONL validator using local schemas.
- `app/scripts/ui-audit.mjs`: Playwright DOM/ARIA audit helper.
- `schemas/a2ui/`: local A2UI schemas and examples for v0.8, v0.9, v0.10.
- `tools/mcp-app/`: isolated MCP Apps starter with its own package tree.
- `docs/agent/`: agent memory, environment, verification, status, and strategy docs.
- `docs/hackathon/`: saved event pages.
- `docs/protocols/`: saved protocol docs and PDFs.
- `docs/tools/`: saved docs for adjacent tools.
- `reference_cache/`: ignored shallow clones for lookup; do not rely on this being committed.

## Model And Tool Choices

- Use OpenAI if the scaffold expects `OPENAI_API_KEY` and speed matters.
- Use Gemini/Google by default for the product model path when practical; target `gemini-2.5-flash` and read `docs/google/README.md` first.
- Use Anthropic if the Python agent path benefits from Claude reasoning and `ANTHROPIC_API_KEY` is available.
- Use LangGraph when the interaction needs multi-step state, branching, or persistent agent flow.
- Use Daytona only if the demo needs sandboxed code execution or external runtime environments.
- Use Playwright after UI changes, before demo recording, and whenever layout/interaction claims need verification.

## Dependency Boundaries

- Main app uses Zod 3. Keep `mcp-use` JS out of `app/` unless the conflict is resolved deliberately.
- MCP app uses Zod 4. Keep it in `tools/mcp-app/`.
- Prefer `PATH=/opt/homebrew/bin:$PATH` for all Node/npm commands.

## Implementation Documentation

- Put notes for new components, scripts, and subsystems in `docs/code/`.
- Use those notes to preserve why a module exists, how it connects, and what future liabilities to remember after compaction.
