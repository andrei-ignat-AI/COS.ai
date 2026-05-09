# Hackathon Brief

Event: Generative UI Global Hackathon: Agentic Interfaces.

Local edition: Eindhoven, Saturday May 9, 2026, 12:00-18:00 CEST.

Sponsor context: Google DeepMind with A2UI as a central protocol; CopilotKit, AG-UI, MCP Apps, Manufact/mcp-use, LangChain, and Daytona are core ecosystem pieces.

## Mission

Build **COS.ai Evening Mission Control**: a working AI application where a living-room Chief Operating System detects a messy evening, generates an interactive resolver UI at runtime, lets the human approve bounded actions, and produces a final plan/audit trail.

The key test: would this be impossible or pointless as a plain chatbot?

Current north star:

```text
Life creates a collision -> COS.ai generates an operating surface -> the human approves actions -> the household plan updates.
```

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
2. Build deterministic fake household feeds and a golden resolver before relying on Gemini.
3. Create a collaborative agent flow: fake feeds -> collision detection -> generated resolver UI -> user approvals -> final plan/audit.
4. Validate A2UI where used.
5. Verify UI with Playwright/browser.
6. Cut MCP Apps for the initial slice unless the user explicitly pivots.
7. Use `COS Ambient Glass` from `DESIGN.md` / `docs/agent/UI-DESIGN-SYSTEM.md`; do not make the prototype look like a generic dashboard.

Avoid:

- A polished chatbot with generic cards.
- Excessive framework plumbing.
- Full autonomy before the collaborative demo path works.
- Switching IDEs or stacks mid-sprint.
- Real Apple Health/Yazio/email/calendar/ticket/bank integrations.
- Open-ended HTML generation.

## Useful Local Docs

- `docs/hackathon/generative-ui-handbook.html`
- `docs/hackathon/eindhoven-event.html`
- `docs/protocols/a2ui-v0.9-spec.html`
- `docs/protocols/copilotkit-a2ui.html`
- `docs/protocols/ag-ui-generative-ui-specs.html`
- `docs/tools/manufact-docs.html`
- `docs/agent/PARTNER-TOOLS.md`
- `docs/agent/WIDGET-STRATEGY.md`
- `docs/agent/PROJECT-SPECIFICS.md`
- `docs/agent/ACTION-CHUNKS.md`
- `DESIGN.md`
- `docs/agent/UI-DESIGN-SYSTEM.md`
