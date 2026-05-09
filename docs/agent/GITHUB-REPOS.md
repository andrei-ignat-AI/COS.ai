# GitHub Repo Research

Last updated: 2026-05-09.

Purpose: save high-value repositories and implementation ideas for the Eindhoven Generative UI hackathon. This is not a complete link dump; it is a shortlist for fast revisits during the build.

## Strongest Repos To Revisit

### CopilotKit/OpenGenerativeUI

Link: https://github.com/CopilotKit/OpenGenerativeUI

Why it matters:

- Best discovered example of open-ended generative UI with CopilotKit and LangGraph-style agents.
- The agent generates live HTML/SVG/Canvas/Three.js-style visual artifacts that render in sandboxed iframes.
- Uses a skill-based agent architecture instead of one giant system prompt.
- Has a practical decision matrix for when to use SVG, HTML widgets, charts, simulations, 3D, D3, Mermaid, etc.
- Includes useful UI engineering details: iframe sandboxing, progressive loading, auto-resize via `ResizeObserver`, and a design-system/MCP server that assembles iframe-ready documents.

What to borrow:

- A small "visual output decision matrix" for our agent prompt.
- The idea of progressive disclosure: keep the default agent narrow, then load more instructions only when generating a specific UI type.
- As a stretch path, add one sandboxed `GeneratedArtifact` renderer for diagrams or simulations that do not fit a tight A2UI catalog.

What not to copy blindly:

- Do not make raw HTML generation the primary path if the runtime model is Gemini 2.5 Flash. The repo itself warns that open-ended generative UI needs high-capability models; smaller models produce broken layouts.
- Do not import the whole monorepo pattern. It is too much for a six-hour sprint.

## Protocol And Taxonomy Repos

### google/A2UI

Link: https://github.com/google/A2UI

Why it matters:

- Official A2UI repository.
- Confirms the core philosophy we should follow: declarative UI data, trusted client-side component catalog, incremental updates, and framework-agnostic rendering.
- Includes official specs, schemas, tests, renderers, sample app, Gemini-powered ADK restaurant finder demo, A2UI Composer, and A2UI Theater.

What to borrow:

- Keep the agent restricted to a small catalog of approved components.
- Validate generated UI against local A2UI schemas before trusting it.
- Prefer flat component lists with stable IDs and data-model bindings over nested free-form UI.
- Treat A2UI as "safe like data, expressive like code": the frontend owns actual rendering and styling.

### CopilotKit/generative-ui

Link: https://github.com/CopilotKit/generative-ui

Current note: this repo says the latest version lives in the CopilotKit monorepo at `examples/showcases/generative-ui`.

Current canonical path:

https://github.com/CopilotKit/CopilotKit/tree/main/examples/showcases/generative-ui

Why it matters:

- Best concise taxonomy of the three useful patterns:
  - Controlled Generative UI: prebuilt components selected by the agent.
  - Declarative Generative UI: A2UI/Open-JSON-UI payloads rendered by the client.
  - Open-ended Generative UI: MCP Apps/custom iframe-style UI.
- Helps choose the right level of freedom for the demo.

What to borrow:

- Our main path should be declarative A2UI, with controlled components for critical interactions.
- MCP Apps is optional if the chosen idea naturally benefits from server-returned embedded apps.

### ag-ui-protocol/ag-ui

Link: https://github.com/ag-ui-protocol/ag-ui

Why it matters:

- AG-UI is the runtime bridge between agents and frontend applications: streaming, state sync, frontend tools, generative UI, and human-in-the-loop.
- CopilotKit already hides much of the transport complexity, so this is mainly reference material unless we debug protocol-level behavior.

What to borrow:

- Keep user actions and agent state explicit.
- Treat frontend tools and human approval as first-class, not as afterthoughts.

### MCP-UI-Org/mcp-ui

Link: https://github.com/MCP-UI-Org/mcp-ui

Why it matters:

- Good reference for MCP Apps / UI-over-MCP patterns.
- Useful if our final idea needs tool-produced embedded UIs, remote app surfaces, or iframe-style widgets.

What to borrow:

- Use only if the product idea justifies an MCP Apps path. Otherwise it is extra surface area.

## Concrete Demo Inspiration

### CopilotKit/with-agent-spec

Link: https://github.com/CopilotKit/with-agent-spec

Why it matters:

- Small starter showing Next.js + FastAPI backend + Agent Spec + CopilotKit + A2UI frontend tool rendering.
- Domain examples are concrete: calendar, inbox, email compose, daily brief dashboard.
- Useful if we need another working reference for A2UI cards and action dispatch.

What to borrow:

- Look at its product surface choices: calendar, inbox, email, dashboard are all familiar UI domains where generated structure is useful.
- It documents real A2UI/CopilotKit clipping and key-warning workarounds, so revisit if our rendered cards clip inside chat.

### CopilotKit/excalidraw-studio

Link: https://github.com/CopilotKit/excalidraw-studio

Why it matters:

- Strong demo pattern: "describe anything and watch it draw itself," then the user can open/edit/export the result.
- Uses chat plus an editable workspace, not just static rendered output.
- Supports multiple diagram modes: architecture, sequence diagram, wireframe, freehand sketch, storyboard.
- README explicitly shows `google:gemini-2.5-flash` as a possible model string.

What to borrow:

- The product pattern: generated artifact + editable workspace + chat-driven refinement.
- For our hackathon, a generated workflow/canvas/planner that the user can directly edit may be more impressive than a generated card alone.

What not to copy blindly:

- Full Excalidraw/MCP app integration is probably too much unless the chosen idea is diagramming or whiteboarding.

### excalidraw/excalidraw-mcp

Link: https://github.com/excalidraw/excalidraw-mcp

Why it matters:

- Reference MCP server for streamable Excalidraw diagrams.
- Useful only if we intentionally pivot into editable diagrams.

### CopilotKit/CopilotKit MCP Apps Showcase

Link: https://github.com/CopilotKit/CopilotKit/tree/main/examples/showcases/mcp-apps

Why it matters:

- Shows MCP Apps patterns for airline booking, hotel booking, investment simulator, and Kanban board.
- Clear tool/resource pattern: a tool declares a UI resource in `_meta`, the resource serves `text/html+mcp`, and the app renders it in an iframe.

What to borrow:

- Multi-step wizard pattern.
- Kanban/portfolio/booking examples as idea prompts.

### CopilotKit/open-research-ANA

Link: https://github.com/CopilotKit/open-research-ANA

Why it matters:

- Research canvas with real-time search and human-in-the-loop.
- Useful if our product idea becomes a research/analysis workspace rather than a form/dashboard generator.

What to borrow:

- Canvas + evidence + HITL pattern.

## Practical Design Takeaways

- Use A2UI as the main path: small trusted component catalog, schema validation, good data binding, stable actions.
- Use controlled components for anything that must not break: approval buttons, selectors, final submission actions, persistent artifact controls.
- Keep open-ended generated HTML as a stretch feature or specialized artifact renderer, not the default generation target.
- The winning demo should show the agent changing the interface while the user acts in it, not just rendering a pretty static card.
- Strong idea shape: chat asks intent -> agent generates task-specific UI -> user interacts directly -> agent updates UI/data -> final artifact/action emerges.
- Good reusable domains from researched repos: travel/search wizards, editable diagrams, research canvas, Kanban/workflow boards, dashboards, meeting/calendar/inbox flows, simulations/explainers.

## Open Questions For Idea Selection

- What is the domain where generated UI is obviously better than a static form?
- What can be completed in six hours with our current stack and Gemini 2.5 Flash?
- What can judges interact with in under two minutes?
- What component catalog would make Gemini reliable instead of creative in a brittle way?
- What is the "artifact" users leave with: plan, diagram, board, booking flow, brief, decision dashboard, generated checklist, or simulation?
