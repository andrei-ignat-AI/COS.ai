# Partner Tooling Setup

Code/config:

- `app/package.json`
- `app/agent/pyproject.toml`
- `tools/mcp-app/package.json`
- `docs/agent/PARTNER-TOOLS.md`
- `docs/agent/WIDGET-STRATEGY.md`

Purpose:

Record the installed sponsor/partner stack for the hackathon: A2UI/CopilotKit, LangChain/LangGraph, Gemini/Google ADK, A2A, MCP Apps/mcp-use, Daytona, and Playwright verification.

Design decisions:

- Keep `app/` as the main path with CopilotKit + A2UI + LangGraph.
- Keep MCP Apps isolated in `tools/mcp-app/` because that path uses Zod 4 while the main app uses Zod 3.
- Install Python `google-adk` for optional Google-native A2UI/A2A/MCP experiments.
- Do not install TypeScript `@google/adk` into `app/`; create an isolated workspace later if needed.
- Use trusted widgets selected/configured by the model, not arbitrary generated frontend code, for the main demo.

How it connects:

- Gemini or the Python agent can generate constrained UI data.
- A2UI validation checks protocol payloads.
- CopilotKit/React renders trusted widgets.
- A2A, ADK, MCP Apps, and Daytona are optional side paths that return data/artifacts/widgets into the main UI.

Verification:

- Main app build/audit.
- MCP app build/audit.
- Python import smoke test.
- JS partner import smoke test.
- A2UI validation.
- Daytona CLI version check.

Liabilities / future notes:

- Python ADK adds a larger Google Cloud dependency tree and currently resolves `starlette==0.52.1`; keep import smoke tests after Python changes.
- Avoid adding another runtime boundary until a product idea requires it.
