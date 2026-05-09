# MCP Apps, Manufact, And mcp-use

Last updated: 2026-05-09.

Scope: first-party MCP Apps / Manufact / mcp-use setup notes for this repo.

## Why This Matters For The Hackathon

The hackathon materials emphasize agentic interfaces, A2UI, AG-UI, and MCP Apps. For our repo:

- Google/A2UI is the main declarative UI path.
- CopilotKit/AG-UI is the main app integration layer.
- Manufact/mcp-use is the optional MCP Apps path for embedded widgets and deployable MCP servers.
- MCP Apps is useful only if the chosen idea needs a ChatGPT/Claude/VS Code-style embedded app or tool-returned widget.

## First-Party Sources Used

- Hackathon handbook: `docs/hackathon/generative-ui-handbook.html`
- Manufact/mcp-use docs: `docs/tools/mcp-use/`
- Manufact cached page: `docs/tools/manufact-docs.html`
- Model Context Protocol MCP Apps spec: `docs/protocols/mcp-apps/`
- MCP-UI official repo docs: `docs/tools/mcp-ui/`
- OpenAI Apps SDK quickstart: `docs/tools/openai-apps-sdk/quickstart.html`

## Installed Pieces

### Main App

Path: `app/`

Installed MCP-facing packages:

- `@modelcontextprotocol/sdk@1.29.0`
- `@mcp-ui/client@7.1.0`

Role: consume/render MCP UI resources from the main app if we integrate MCP UI into the primary CopilotKit/A2UI app.

### Python Agent

Path: `app/agent/`

Installed:

- `mcp-use>=1.7.0`

Verified:

```bash
cd app/agent
UV_CACHE_DIR=/private/tmp/uv-cache uv run python -c "import mcp_use; print('python mcp-use import ok')"
```

Note: `mcp-use` logs anonymized telemetry unless `MCP_USE_ANONYMIZED_TELEMETRY=false` is set.

### MCP App Workspace

Path: `tools/mcp-app/`

Installed first-party MCP Apps / MCP UI packages:

- `mcp-use@1.27.0`
- `@modelcontextprotocol/ext-apps@1.7.1`
- `@mcp-ui/server@6.1.0`
- `@openai/apps-sdk-ui@0.2.2`

Role:

- `mcp-use`: Manufact framework/CLI for MCP Apps, widgets, inspector, and deployment.
- `@modelcontextprotocol/ext-apps`: official MCP Apps SDK/spec implementation package.
- `@mcp-ui/server`: official MCP-UI server helper package for creating UI resources.
- `@openai/apps-sdk-ui`: OpenAI Apps SDK UI support for ChatGPT-compatible widgets.

Verified:

```bash
cd tools/mcp-app
PATH=/opt/homebrew/bin:$PATH npm run build
PATH=/opt/homebrew/bin:$PATH npm audit --omit=dev
```

Expected: build/typecheck pass and audit reports `found 0 vulnerabilities`.

## Design Boundary

Keep `tools/mcp-app/` isolated from `app/` unless the idea clearly requires MCP Apps.

Reason:

- Main app uses Zod 3.
- MCP app uses Zod 4 and MCP Apps-specific packages.
- Mixing these paths early creates avoidable dependency and mental overhead.

## When To Use This Path

Use MCP Apps / mcp-use if the selected hackathon idea needs:

- an embedded widget returned by an MCP tool;
- a demo that can run inside ChatGPT/Claude/other MCP hosts;
- a deployable MCP server;
- iframe/resource-style UI rather than A2UI component catalog rendering;
- Manufact Inspector or deployment as part of the story.

Do not use it for the main app if A2UI/CopilotKit can express the interaction cleanly.

## Practical Build Pattern

1. Keep the main demo in `app/` unless the idea demands MCP Apps.
2. Use `tools/mcp-app/` for a separate embedded-widget experiment.
3. Use first-party mcp-use docs in `docs/tools/mcp-use/` before changing server/tool/widget code.
4. If the widget must render MCP UI resources directly, refer to:
   - `docs/protocols/mcp-apps/modelcontextprotocol-ext-apps-spec-2026-01-26.mdx`
   - `docs/tools/mcp-ui/mcp-ui-readme.md`
5. If the target host is ChatGPT Apps, refer to:
   - `docs/tools/openai-apps-sdk/quickstart.html`
   - `docs/tools/mcp-use/chatgpt-apps-flow.md`

## Current Recommendation

For the hackathon product, keep A2UI/CopilotKit as the primary path and use MCP Apps/mcp-use only if:

- we choose an idea whose strongest demo is an embedded app/widget;
- we want to show Manufact deployment/Inspector explicitly;
- or we need a sandboxed iframe-style UI that does not fit A2UI.

For the current COS.ai Evening Mission Control slice, MCP Apps are explicitly cut from the initial build. Keep `tools/mcp-app/` as prepared optional infrastructure, but do not spend implementation time there unless the user explicitly pivots.
