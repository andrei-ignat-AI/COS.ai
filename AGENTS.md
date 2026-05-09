# Agent Instructions

Scope: this file applies to the entire repository.

Direct system, developer, and user instructions override this file. More specific nested `AGENTS.md` files override this file for their subtrees.

## Mission

Build a strong working prototype for the May 9, 2026 Eindhoven Generative UI Global Hackathon sponsored by Google DeepMind. The prototype must show an agent rendering useful interactive UI at runtime, not a chat wrapper with decoration.

Current default strategy: collaborative agent first. Let the agent generate and update UI surfaces, but keep human approval for consequential actions. Full autonomy is a stretch goal only after the demo path is solid.

## After Compaction

Read these files first, in order:

1. `docs/agent/STATUS.md` - current goal, latest decisions, next actions, blockers.
2. `docs/agent/PROJECT-SPECIFICS.md` - COS.ai product thesis, demo story, fake data world, rules, and script.
3. `docs/agent/ACTION-CHUNKS.md` - chunk-by-chunk build order; execute one chunk at a time.
4. `DESIGN.md` - concise COS.ai design charter.
5. `docs/agent/UI-DESIGN-SYSTEM.md` - detailed UI design, widget, QA, and deployment guidance.
6. `docs/agent/ENVIRONMENT.md` - exact installed tools, versions, paths, and caveats.
7. `docs/agent/STACK-MAP.md` - how A2UI, AG-UI/CopilotKit, MCP Apps, LangGraph, and Playwright fit together.
8. `docs/agent/VERIFICATION.md` - canonical checks before claiming something works.
9. `docs/agent/ENGINEERING.md` - coding/documentation rules, heuristics, and pivot guidance.
10. `docs/agent/CODEX-SKILLS.md` - installed/optional Codex skill guidance.
11. `docs/agent/GITHUB-REPOS.md` - useful external repo links and design takeaways.
12. `docs/agent/PARTNER-TOOLS.md` - installed partner stack and what to use when.
13. `docs/agent/WIDGET-STRATEGY.md` - how to expose custom widgets to the generative UI agent.
14. `docs/agent/MCP-APPS-MANUFACT.md` - MCP Apps, Manufact, and mcp-use setup notes.
15. `docs/google/README.md` - canonical Google/Gemini/A2UI/A2A/ADK project note.
16. `WORKFLOWS.md` - repeatable project workflows.

For ChatGPT Pro brainstorming handoff, use `docs/agent/CHATGPT-PRO-PROMPT.md`.

Do not rely on memory alone when any of those files can answer the question.

## Working Rules

- Optimize for a working 2-3 minute demo. Shipping beats architecture.
- Product direction is currently `COS.ai Evening Mission Control`; read `docs/agent/PROJECT-SPECIFICS.md` before building.
- Execute only one chunk from `docs/agent/ACTION-CHUNKS.md` at a time.
- For UI work, follow `DESIGN.md` and `docs/agent/UI-DESIGN-SYSTEM.md`.
- Prefer the main app in `app/` unless the task specifically needs MCP Apps in `tools/mcp-app/`.
- Validate generated A2UI JSON/JSONL with local schemas before trusting it.
- Use Playwright or browser verification for user-facing UI changes.
- Keep changes focused. Avoid broad refactors, dependency churn, and decorative complexity during the hackathon.
- If dependencies, paths, commands, or architectural decisions change, update `docs/agent/STATUS.md` and, when relevant, `docs/agent/ENVIRONMENT.md`.
- For every component, script, or meaningful subsystem written here, add or update a matching Markdown note under `docs/code/`.
- After each larger implementation milestone, commit the work with git so we can revert quickly.
- Preserve user changes. Do not revert unrelated files.

## Coding Style

- TypeScript/React: follow the scaffold's existing Next.js, React 19, Tailwind 4, and component patterns.
- Python: follow the scaffolded LangGraph agent style in `app/agent/`; use `uv` for dependency management.
- UI: use existing UI primitives and lucide icons where practical. Keep interfaces usable, dense enough for demos, and visually verified.
- A2UI: do not invent fields. Check `schemas/a2ui/`, `docs/protocols/`, and `reference_cache/A2UI/` when unsure.
- Prefer simple, modular code that solves the task. Avoid clever abstractions unless they clearly reduce risk or complexity.

## Canonical Commands

Prefer Node 24 from Homebrew:

```bash
PATH=/opt/homebrew/bin:$PATH node --version
```

Main app:

```bash
cd app
PATH=/opt/homebrew/bin:$PATH npm run dev
PATH=/opt/homebrew/bin:$PATH npm run build
PATH=/opt/homebrew/bin:$PATH npm audit --omit=dev
npm run validate:a2ui -- ../reference_cache/A2UI/specification/v0_9/test/cases/contact_form_example.jsonl
```

MCP app:

```bash
cd tools/mcp-app
PATH=/opt/homebrew/bin:$PATH npm run dev
PATH=/opt/homebrew/bin:$PATH npm run build
PATH=/opt/homebrew/bin:$PATH npm audit --omit=dev
```

Python agent import smoke test:

```bash
cd app/agent
uv run python -c "import copilotkit, langgraph, langchain, google.genai, google.adk, mcp_use, daytona, daytona_sdk, a2a, jsonschema; print('python agent imports ok')"
```
