# ChatGPT Pro Brainstorm Prompt

Copy this into ChatGPT with GPT-5.5 Pro when we want high-reasoning help for ideation, architecture review, risk analysis, or demo planning.

```text
You are helping us brainstorm and pressure-test a six-hour hackathon build for the Eindhoven Generative UI Global Hackathon, sponsored by Google DeepMind.

Use high reasoning. Be concrete, skeptical, and implementation-aware. We do not need generic startup ideas; we need a buildable prototype that demonstrates runtime-generated interactive UI.

Context:
- The goal is an agentic Generative UI prototype, not a chat wrapper.
- The demo should show an agent generating or updating interactive UI at runtime, and the user should be able to act inside that UI.
- Current product direction is COS.ai, Chief Operating System for everyday life.
- Current slice is COS.ai Evening Mission Control: a living-room wall tablet detects a messy evening, generates an interactive resolver, gathers human approvals, and produces a final plan/audit trail.
- North star: life creates a collision -> COS.ai generates an operating surface -> human approves actions -> household plan updates.
- Current UI direction is COS Ambient Glass: premium wall-mounted household OS, dark high-contrast evening surface, electric cobalt accents, warm amber highlights, emerald approvals, large wall-readable typography, source badges, rule pills, and audit receipts.
- We are building locally in a prepared repo at /Users/_iggnat_/Desktop/hackathonGoogle.
- Main path: Next.js 16, React 19, Tailwind 4, CopilotKit 1.57.1, A2UI v0.9, Python LangGraph agent.
- Target model for the product runtime is probably Gemini 2.5 Flash.
- We have Gemini JS/Python SDKs installed, Google ADK Python installed, A2A SDKs installed, Daytona SDKs/CLI installed, LangChain/LangGraph JS+Python installed, official docs cached, A2UI v0.9 schemas cached, an A2UI validator, and Playwright/browser audit tooling.
- Optional path: MCP Apps starter exists in tools/mcp-app with mcp-use, MCP Apps ext-apps, MCP-UI server, and OpenAI Apps SDK UI. Only use this if the idea strongly benefits from an embedded app/iframe/tool resource model.
- Optional path: A2A can call a specialist agent/service and return structured data/artifacts for the main app to render.
- Optional path: Daytona can run generated code or commands in a sandbox and return results for a widget.
- Current strategy: collaborative agent first; full autonomy only if time remains.
- Current build order is documented in docs/agent/ACTION-CHUNKS.md. We execute one chunk at a time.
- Design rules are documented in DESIGN.md and docs/agent/UI-DESIGN-SYSTEM.md.

Important design constraints:
- Prefer a tight trusted A2UI component catalog over arbitrary HTML generation, because Gemini 2.5 Flash should be guided with schemas and constrained choices.
- The frontend should own rendering and styling. The model should output structured UI/data/actions.
- Open-ended HTML/SVG/Canvas generation is allowed only as a deliberate stretch feature or special artifact renderer.
- Strong demos have this loop: user states goal -> agent generates task-specific UI -> user interacts directly -> agent updates UI/data -> final artifact/action emerges.
- Avoid overbuilding. We need one impressive loop, not a platform.
- Preferred first custom widgets: DecisionMatrix, ApprovalDiff, ToolRunPanel, DataLens, SandboxResult, AgentCard.
- COS.ai widget catalog: MomentCanvas, AmbientWidgetGrid, SignalTile, TimelineRail, HealthTrendTile, MacroWheel, MealOptionShelf, WorkoutRecoveryCard, TicketGuardrailCard, EmailApprovalDiff, BillReminderCard, AuditTrailRibbon, PreferenceDock.
- Initial cuts: real Apple Health/Yazio/email/calendar/ticket/bank APIs, database persistence, voice, MCP Apps, open-ended HTML generation, real Apple widgets, unofficial Yazio APIs, Stitch MCP setup, and new UI/deployment packages unless explicitly approved.
- Model can control only safe layout levers: priority, size, density, emphasis, placement intent, visibility. Frontend owns all styling and rendering.

Useful repo research:
- google/A2UI: official A2UI repo. Key principle: declarative UI data plus trusted component catalog, "safe like data, expressive like code."
- CopilotKit/generative-ui and CopilotKit/CopilotKit examples/showcases/generative-ui: taxonomy of controlled, declarative, and open-ended Generative UI.
- CopilotKit/OpenGenerativeUI: useful inspiration for sandboxed visual artifacts and skill-based agent prompting, but too open-ended as the main route for Gemini 2.5 Flash.
- CopilotKit/excalidraw-studio and excalidraw/excalidraw-mcp: strong pattern of generated artifact plus editable workspace.
- CopilotKit/with-agent-spec: useful A2UI starter with calendar/inbox/email/dashboard examples.
- CopilotKit/CopilotKit examples/showcases/mcp-apps: good multi-step wizard and MCP Apps reference.
- Official partner stack now available locally: CopilotKit, LangChain/LangGraph, Manufact/mcp-use, MCP Apps, A2A, Google ADK, Daytona.

What I want from you:
1. Generate 8-12 hackathon product ideas that specifically require runtime-generated UI.
2. For each idea, include:
   - target user and pain
   - the exact runtime-generated UI moment
   - why it is better than a static UI
   - a minimal A2UI component catalog
   - Gemini 2.5 Flash reliability risk
   - six-hour implementation slice
   - two-minute demo script
   - judging strength
3. Rank the top 3 using these criteria:
   - demo clarity
   - Generative UI centrality
   - feasibility in six hours
   - visual/interactivity impact
   - low dependency on external APIs
   - robustness with constrained model output
4. Pick one recommended idea and give a concrete build plan:
   - user flow
   - core components
   - data model
   - A2UI actions/events
   - agent prompt shape
   - what to build first
   - what to cut if time runs out
5. Be direct if an idea is too broad or not actually Generative UI.

Current question/problem to analyze:
[PASTE CURRENT QUESTION HERE]
```
