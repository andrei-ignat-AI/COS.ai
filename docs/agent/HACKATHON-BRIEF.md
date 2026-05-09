# Hackathon Brief

Event: Generative UI Global Hackathon: Agentic Interfaces.

Local edition: Eindhoven, Saturday May 9, 2026, 12:00-18:00 CEST.

Sponsor context: Google DeepMind with A2UI as a central protocol; CopilotKit, AG-UI, MCP Apps, Manufact/mcp-use, LangChain, and Daytona are core ecosystem pieces.

## Mission

Build a working AI application where the agent generates interactive UI at runtime.

The key test: would this be impossible or pointless as a plain chatbot?

## Tracks

- Kill the Dashboard: agent generates the exact visualization, form, or control surface needed now.
- The Copilot That Ships: copilot renders interactive UI for confirmation, tweaking, and execution.
- Agent App Store: MCP-powered apps where agents discover, compose, and present multi-tool UI experiences.
- No Designer, No Problem: the agent is effectively the frontend and generates the user-facing interface at runtime.

## Submission Requirements

Prepare:

- Project name.
- One-sentence pitch.
- Short description.
- Public GitHub repo.
- 2-3 minute demo video.
- Protocols used.
- Team roles.

## Local Strategy

Default build path:

1. Use `app/` with CopilotKit + A2UI + LangGraph.
2. Create a collaborative agent flow: prompt -> generated UI -> user interaction -> agent update/action.
3. Validate A2UI where used.
4. Verify UI with Playwright/browser.
5. Keep MCP Apps in reserve unless the product idea truly needs embedded MCP widgets.

Avoid:

- A polished chatbot with generic cards.
- Excessive framework plumbing.
- Full autonomy before the collaborative demo path works.
- Switching IDEs or stacks mid-sprint.

## Useful Local Docs

- `docs/hackathon/generative-ui-handbook.html`
- `docs/hackathon/eindhoven-event.html`
- `docs/protocols/a2ui-v0.9-spec.html`
- `docs/protocols/copilotkit-a2ui.html`
- `docs/protocols/ag-ui-generative-ui-specs.html`
- `docs/tools/manufact-docs.html`
- `docs/agent/PARTNER-TOOLS.md`
- `docs/agent/WIDGET-STRATEGY.md`
