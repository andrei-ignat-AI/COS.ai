# Partner Tools

Last updated: 2026-05-09.

This file is the practical map for sponsor/partner tools installed in this repo. Use it to decide what to reach for during the hackathon.

Current product: **COS.ai Evening Mission Control**. The initial slice should use local deterministic fake tools plus CopilotKit/A2UI/LangGraph/Gemini. Do not add paid/live APIs unless the user explicitly approves.

UI package position: use the installed stack first: Tailwind, local UI primitives, Radix pieces, Recharts, and Lucide. Motion, Magic UI, Tremor, Stitch MCP, and cloud deploy services are optional later and require explicit approval.

## Decision Matrix

| Need | Use First | Why | Local Source |
| --- | --- | --- | --- |
| Agent renders interactive UI in the main app | A2UI + CopilotKit | Matches hackathon theme and keeps model output constrained | `schemas/a2ui/`, `app/src/app/declarative-generative-ui/` |
| Frontend tool calls, approvals, and app-native controls | CopilotKit / AG-UI | Built for React agent apps and generative UI | `docs/tools/copilotkit/`, `docs/protocols/ag-ui-generative-ui-specs.html` |
| Stateful multi-step agent flow | LangGraph / LangChain | Durable state, streaming, human-in-the-loop, tool orchestration | `app/agent/`, `docs/tools/langchain/` |
| Gemini model path | Google GenAI SDK / LangChain Google | Sponsor-aligned, supports structured output and tool calling | `docs/google/README.md` |
| Google-native agent experiment | Google ADK Python | Useful for ADK + A2UI/A2A/MCP demos; not primary path | `docs/tools/google-adk/` |
| Agent-to-agent service boundary | A2A | Discovery, tasks, streaming, remote specialist agents | `docs/protocols/a2a/` |
| Embedded widget returned from a tool/MCP server | MCP Apps / mcp-use / MCP-UI | Best fit for ChatGPT/Claude-style iframe widgets | `tools/mcp-app/`, `docs/agent/MCP-APPS-MANUFACT.md` |
| Isolated code execution or generated-code validation | Daytona | Secure sandboxes and optional MCP server | `docs/tools/daytona/` |
| Browser/DOM feedback loop | Playwright | Verifies rendered UI and interactive state | `app/scripts/ui-audit.mjs`, `docs/tools/playwright-mcp*.html` |

## Installed Packages

### Main App: `app/`

Primary runtime:

- `@google/genai@2.0.1`
- `@ai-sdk/google@3.0.71`
- `@copilotkit/a2ui-renderer@1.57.1`
- `@copilotkit/react-core@1.57.1`
- `@copilotkit/react-ui@1.57.1`
- `@copilotkit/runtime@1.57.1`
- `@copilotkit/shared@1.57.1`
- `@langchain/core@1.1.45`
- `@langchain/google@0.1.11`
- `@langchain/google-genai@2.1.30`
- `@langchain/langgraph@1.3.0`
- `@langchain/langgraph-sdk@1.9.1`
- `langchain@1.4.0`
- `@a2a-js/sdk@0.3.13`
- `@modelcontextprotocol/sdk@1.29.0`
- `@mcp-ui/client@7.1.0`
- `@daytona/sdk@0.173.0`
- `@daytonaio/sdk@0.173.0`

Decision: do not install `@google/adk` into `app/` right now. It pulls a Zod 4-oriented dependency tree while the main CopilotKit scaffold uses Zod 3. If TypeScript ADK becomes necessary, create an isolated `tools/adk-*` workspace.

### Python Agent: `app/agent/`

Primary runtime:

- `google-genai==1.75.0`
- `google-adk==1.33.0`
- `langchain==1.2.15`
- `langgraph==1.1.6`
- `langchain-google-genai==4.2.2`
- `copilotkit==0.1.87`
- `a2a-sdk==1.0.2`
- `mcp-use==1.7.0`
- `daytona==0.173.0`
- `daytona-sdk==0.173.0`
- `jsonschema==4.26.0`

ADK note: adding `google-adk` pulled a larger Google Cloud/observability stack and resolved `starlette` to `0.52.1`; verify FastAPI imports after dependency changes.

ADK CLI usage: `cd app/agent && uv run adk --help`. It is not installed globally.

### MCP App: `tools/mcp-app/`

Primary runtime:

- `mcp-use@1.27.0`
- `@modelcontextprotocol/ext-apps@1.7.1`
- `@mcp-ui/server@6.1.0`
- `@openai/apps-sdk-ui@0.2.2`
- `zod@4.3.5`

Keep this workspace isolated from `app/`.

## Practical Recommendation

Use this order unless the selected idea clearly changes it:

1. Build the demo in `app/` with CopilotKit + A2UI + Python LangGraph.
2. Build the deterministic COS.ai golden path before Gemini.
3. Use Gemini 2.5 Flash with tight schemas and local A2UI validation.
4. Add custom widgets as trusted React renderers, not arbitrary generated code.
5. Use CopilotKit frontend tools for approvals and app actions.
6. Cut MCP Apps/mcp-use for the initial slice unless the demo explicitly pivots to embedded widgets.
7. Use A2A only for a separate specialist agent/service.
8. Use Daytona only for code execution, sandbox previews, or a sandbox-centered idea.

## First-Party Source Pointers

- Hackathon stack: `docs/agent/HACKATHON-BRIEF.md`
- COS.ai product direction: `docs/agent/PROJECT-SPECIFICS.md`
- COS.ai build chunks: `docs/agent/ACTION-CHUNKS.md`
- Google/Gemini/A2UI/A2A/ADK: `docs/google/README.md`, `docs/protocols/a2a/`, `docs/tools/google-adk/`
- CopilotKit/AG-UI: `docs/tools/copilotkit/`, `docs/protocols/ag-ui-generative-ui-specs.html`
- LangChain/LangGraph: `docs/tools/langchain/`
- Manufact/mcp-use/MCP Apps: `docs/agent/MCP-APPS-MANUFACT.md`
- Daytona: `docs/tools/daytona/`
