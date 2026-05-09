# Widget Strategy

Last updated: 2026-05-09.

This file answers: how do we design custom UI elements/widgets that a generative UI agent can use without making the app fragile?

Current product: **COS.ai Evening Mission Control**. Widgets should serve the living-room moment resolver: fake household signals, proactive collision detection, bounded approvals, personalization, final plan, and audit trail.

Design source of truth:

- `DESIGN.md`
- `docs/agent/UI-DESIGN-SYSTEM.md`

## Core Rule

The model should choose and configure trusted widgets; it should not generate arbitrary frontend code for the main demo.

For Gemini 2.5 Flash, the reliable pattern is:

1. We define a small catalog of React widgets.
2. We expose explicit names, props, and constraints to the agent.
3. The agent emits A2UI or a constrained intermediate object.
4. We validate the payload.
5. React renders trusted components.

## Primary Path: A2UI Custom Catalog

Use this for runtime-generated UI surfaces in the main app.

Relevant code:

- `app/src/app/declarative-generative-ui/definitions.ts`
- `app/src/app/declarative-generative-ui/renderers.tsx`
- `app/src/components/ui/`
- `app/src/components/generative-ui/`
- `app/scripts/validate-a2ui.mjs`

Build pattern:

1. Add a widget definition with a small, explicit prop shape.
2. Add the matching renderer component.
3. Add example payloads under a test/demo location when useful.
4. Validate A2UI before relying on model output.
5. Document the widget under `docs/code/`.

COS.ai core widget catalog:

- `AmbientWidgetGrid`: calm idle dashboard grid.
- `SignalTile`: small provenance-rich source signal.
- `MomentCanvas`: main generated resolver surface.
- `TimelineRail`: evening sequence from dinner to PSV kickoff.
- `DecisionCard`: generic choice card for meal/workout/rules.
- `ApprovalCard`: approve/edit/reject surface for consequential actions.
- `RulePill`: visible household rule and autonomy boundary.
- `HealthTrendTile`: wellness trend, explicitly not diagnosis.
- `MacroWheel`: calories/protein/carbs progress.
- `MealOptionShelf`: dinner choices from pantry/macros.
- `TicketGuardrail`: PSV ticket alert under EUR 75, never buy automatically.
- `EmailApprovalDiff`: landlord draft before/after approval.
- `BillReminderCard`: car invoice reminder/snooze.
- `PlanPreview`: final evening plan.
- `AuditRibbon`: visible receipts for every approved/rejected action.
- `PreferencePanel`: color, text size, contrast, density, focus mode.

Generic widgets still useful later:

- `ToolRunPanel`: tool status, inputs, outputs, retry controls.
- `DataLens`: chart/table/form layout from structured data.
- `SandboxResult`: generated code execution result from Daytona.
- `AgentCard`: A2A agent capability/discovery info.

Keep each widget narrow. A model can compose small pieces more reliably than configure one huge super-widget.

## Secondary Path: CopilotKit Frontend Tools

Use this when the UI needs app-native actions or human approval.

Examples:

- confirm an action before executing it;
- let the user edit a model-generated plan;
- collect structured input and pass it back to the agent;
- render a deterministic tool result card.

The important distinction:

- A2UI is the portable declarative UI surface.
- CopilotKit frontend tools are the app action/approval bridge.

## Optional Path: MCP Apps / mcp-use Widgets

Use this when the strongest demo is a tool returning an embedded app/widget, or when the target host is ChatGPT/Claude/MCP-compatible.

Relevant code/docs:

- `tools/mcp-app/`
- `docs/agent/MCP-APPS-MANUFACT.md`
- `docs/protocols/mcp-apps/`
- `docs/tools/mcp-use/`
- `docs/tools/mcp-ui/`

Good use cases:

- chart explorer returned by an MCP tool;
- mini app for editing an artifact;
- widget that can be deployed through Manufact;
- cross-host demo where the UI is not only inside our Next app.

Do not default to this path for the main prototype. It adds another runtime and protocol boundary.

## Optional Path: A2A

Use A2A for agent-to-agent/service communication, not direct widget rendering.

Good use cases:

- a specialist planning agent exposed as a remote service;
- a sandbox/code agent that returns an artifact;
- a data agent that returns structured results for A2UI rendering.

Expected flow:

```text
Main app -> local agent -> A2A specialist -> structured result -> A2UI/CopilotKit widget
```

## Optional Path: Google ADK

Use ADK only when it gives a clear sponsor-aligned advantage:

- exposing or consuming A2A agents;
- using ADK's A2UI or AG-UI integrations directly;
- using ADK's MCP tool bridge;
- demonstrating Google-native agent infrastructure.

Do not rewrite the main LangGraph path into ADK unless the chosen idea makes that worth the cost.

## Optional Path: Daytona

Use Daytona when the generated UI needs to prove something by running code or commands safely.

Good use cases:

- run generated snippets and show results in `SandboxResult`;
- inspect or transform uploaded files in an isolated environment;
- create a live preview sandbox for code artifacts.

Runtime needs:

- `DAYTONA_API_KEY` for SDK/CLI-backed sandbox creation.
- `daytona login` for CLI workflows.

## Design Constraints For Widgets

- Props must be serializable JSON.
- Prefer flat schemas and short enum sets.
- Avoid arbitrary HTML/CSS strings.
- Use Tailwind classes inside trusted React components, not model-generated class soup.
- Every user action should map to a named event/tool call.
- If an action is consequential, require approval.
- Add a `docs/code/` note for every meaningful widget.

## Safe Layout Levers

The agent may set only these layout/control values:

```text
priority: hero | high | normal | low
size: micro | compact | medium | wide | hero
density: relaxed | normal | dense
emphasis: calm | warning | urgent | approved | suggested
placementIntent: top | side | timeline | approval_tray | background
visibility: show | collapse | dim | hide
```

React maps those values to trusted component variants. Gemini must not emit CSS or Tailwind classes.

## First Build Target

For COS.ai, build in this order:

1. `AmbientWidgetGrid`
2. `SignalTile`
3. `MomentCanvas`
4. `TimelineRail`
5. `DecisionCard`
6. `ApprovalCard`
7. `RulePill`
8. `AuditRibbon`
9. Domain cards: health, macro, meal, workout, ticket, email, bill, plan, preferences

That gives us enough vocabulary for the evening resolver while keeping Gemini constrained.
