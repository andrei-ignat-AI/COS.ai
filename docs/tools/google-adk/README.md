# Google ADK Docs Cache

Official Google Agent Development Kit docs cached for local lookup.

Use ADK only if it gives a clear advantage for A2UI, AG-UI, A2A, MCP, or Google-native agent demos. The main path remains `app/` with CopilotKit + A2UI + LangGraph.

Key files:

- `llms.txt`: first-party docs index.
- `python-quickstart.md`: Python ADK quickstart.
- `typescript-quickstart.md`: TypeScript ADK quickstart.
- `a2ui.md`: ADK + A2UI integration.
- `ag-ui.md`: ADK + AG-UI integration.
- `a2a-intro.md`: ADK + A2A overview.
- `mcp-tools.md`: ADK + MCP tool bridge.

Installed:

- `google-adk==1.33.0` in `app/agent/`.
- CLI: `cd app/agent && uv run adk --help`.

Not installed:

- `@google/adk` is intentionally not installed in `app/` because it brings a Zod 4-oriented dependency tree. Use an isolated `tools/adk-*` workspace if TypeScript ADK becomes necessary.
