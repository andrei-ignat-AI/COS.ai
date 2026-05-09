# Stack Map

## One-Screen Mental Model

Primary path: `app/` renders the COS.ai wall-tablet UI, talks to `app/agent/`, and can render A2UI/AG-UI-driven interactive experiences.

Optional path: `tools/mcp-app/` is an isolated MCP Apps starter for embedded widget experiments.

Partner paths: A2A is for specialist agent/service boundaries, Google ADK is for Google-native agent experiments, Daytona is for sandboxed execution, and LangGraph remains the main orchestration path. For the current COS.ai slice, these remain optional unless a later chunk requires them.

Verification path: local schemas validate A2UI; Playwright audits rendered UI; builds/audits keep the environment sane.

Current product path:

```text
COS Ambient Glass design charter -> COS.ai wall shell -> fake household feeds
-> trusted widget catalog -> idle dashboard -> evening collision
-> deterministic resolver -> approvals/audit -> A2UI/Gemini planning
-> Playwright/demo gate -> final plan/submission
```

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

### A2A

A2A is for agent-to-agent interoperability: discovery, task lifecycle, streaming, structured data, and artifacts. It does not render UI directly.

Local source of truth:

- `docs/protocols/a2a/`
- `@a2a-js/sdk@0.3.13`
- `a2a-sdk==1.0.2`

Use only when a specialist agent or separate service boundary helps the demo. Expected pattern: A2A returns structured data/artifacts, then the main app renders them through A2UI/CopilotKit.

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

### Google ADK

Google ADK is installed on the Python side for optional Google-native experiments with A2UI, AG-UI, A2A, and MCP tools.

Local source of truth:

- `docs/google/README.md`
- `docs/tools/google-adk/`
- `google-adk==1.33.0`

Use as a narrow secondary path. Do not rewrite the primary LangGraph/CopilotKit flow into ADK unless the product idea clearly benefits.

## Directory Roles

- `app/`: primary Next.js + CopilotKit + A2UI demo app.
- `app/agent/`: Python LangGraph/CopilotKit agent backend.
- `app/scripts/validate-a2ui.mjs`: A2UI JSON/JSONL validator using local schemas.
- `app/scripts/ui-audit.mjs`: Playwright DOM/ARIA audit helper.
- `schemas/a2ui/`: local A2UI schemas and examples for v0.8, v0.9, v0.10.
- `tools/mcp-app/`: isolated MCP Apps starter with its own package tree.
- `docs/agent/`: agent memory, environment, verification, status, and strategy docs.
- `docs/agent/PROJECT-SPECIFICS.md`: COS.ai product thesis, fake data world, demo script, rules, and cuts.
- `docs/agent/ACTION-CHUNKS.md`: one-chunk-at-a-time build order.
- `DESIGN.md`: concise COS.ai design charter.
- `docs/agent/UI-DESIGN-SYSTEM.md`: detailed COS.ai visual system, trusted widget catalog, QA, and deployment notes.
- `docs/agent/PARTNER-TOOLS.md`: installed partner stack and selection matrix.
- `docs/agent/WIDGET-STRATEGY.md`: custom widget design approach.
- `docs/hackathon/`: saved event pages.
- `docs/protocols/`: saved protocol docs and PDFs, including A2UI, AG-UI, MCP Apps, and A2A.
- `docs/tools/`: saved docs for adjacent tools, including CopilotKit, LangChain, Daytona, Google ADK, mcp-use, MCP-UI, OpenAI Apps SDK, and Playwright.
- `reference_cache/`: ignored shallow clones for lookup; do not rely on this being committed.

## Model And Tool Choices

- Use OpenAI if the scaffold expects `OPENAI_API_KEY` and speed matters.
- Use Gemini/Google by default for the product model path when practical; target `gemini-2.5-flash-lite` for low-latency planner calls and read `docs/google/README.md` first.
- Use Anthropic if the Python agent path benefits from Claude reasoning and `ANTHROPIC_API_KEY` is available.
- Use LangGraph when the interaction needs multi-step state, branching, or persistent agent flow.
- Use Google ADK only for Google-native A2UI/A2A/MCP experiments or if the hackathon idea needs ADK specifically.
- Use A2A when another agent/service should be independently discoverable or callable.
- Use Daytona only if the demo needs sandboxed code execution or external runtime environments.
- Use Playwright after UI changes, before demo recording, and whenever layout/interaction claims need verification.

## Dependency Boundaries

- Main app uses Zod 3. Keep `mcp-use` JS out of `app/` unless the conflict is resolved deliberately.
- Keep TypeScript `@google/adk` out of `app/` unless we isolate it; it is Zod 4-oriented.
- MCP app uses Zod 4. Keep it in `tools/mcp-app/`.
- Prefer `PATH=/opt/homebrew/bin:$PATH` for all Node/npm commands.

## Implementation Documentation

- Put notes for new components, scripts, and subsystems in `docs/code/`.
- Use those notes to preserve why a module exists, how it connects, and what future liabilities to remember after compaction.
