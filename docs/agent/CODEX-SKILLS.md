# Codex Skills Evaluation

Last evaluated: 2026-05-09.

Sources:

- `skill-installer` local curated list from `openai/skills`
- https://github.com/openai/skills
- https://github.com/openai/skills/blob/main/skills/.curated/playwright/SKILL.md
- https://github.com/openai/skills/blob/main/skills/.curated/playwright-interactive/SKILL.md
- https://github.com/openai/skills/blob/main/skills/.curated/screenshot/SKILL.md
- https://github.com/openai/skills/blob/main/skills/.curated/chatgpt-apps/SKILL.md
- https://github.com/openai/skills/blob/main/skills/.curated/figma-generate-design/SKILL.md

## Already Available In This Session

- `frontend-design`: use for COS.ai UI chunks, especially Chunk 1 shell, trusted widget catalog work, and visual polish against `DESIGN.md` / `docs/agent/UI-DESIGN-SYSTEM.md`.
- `openai-docs`: use for OpenAI/API/App SDK docs if we pivot to ChatGPT Apps or OpenAI-specific APIs.
- `browser-use:browser`: available skill/plugin for local browser inspection when its tool surface is present.
- `github:*`: available plugin skills for GitHub PR/CI/publishing workflows.
- `pdf`, `pptx`, `spreadsheets`, etc.: available but not central to the hackathon build.

## Installed User Skills

### `playwright`

Installed at: `/Users/_iggnat_/.codex/skills/playwright`

Status: installed on disk. Restart Codex if the skill is not listed in a running session.

Why it exists:

- Official curated skill for real browser automation, navigation, form filling, snapshots, screenshots, data extraction, and UI-flow debugging.
- Directly supports the project risk area: generative UI can look correct in code and fail in the browser.
- Complements the existing `app/scripts/ui-audit.mjs`; it does not replace our app-specific audit script.

Skill quick path:

```bash
export CODEX_HOME="${CODEX_HOME:-$HOME/.codex}"
export PWCLI="$CODEX_HOME/skills/playwright/scripts/playwright_cli.sh"
```

Common loop:

```bash
"$PWCLI" open http://localhost:3000
"$PWCLI" snapshot
"$PWCLI" screenshot
```

## Recommended Installs

### 1. `chatgpt-apps`

Install priority: medium. Install if we decide MCP Apps / ChatGPT Apps becomes part of the demo.

Why:

- Official curated skill for apps that combine an MCP server and widget UI.
- We already have `tools/mcp-app/`; this skill would reduce mistakes if we pivot from CopilotKit/A2UI into an MCP Apps demo.
- It has overhead. Do not install/use it unless MCP Apps becomes a real implementation path.

Install:

```bash
python /Users/_iggnat_/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py --repo openai/skills --path skills/.curated/chatgpt-apps
```

Then restart Codex.

### 2. `screenshot`

Install priority: low to medium. Useful if desktop or OS-level screenshots are needed.

Why:

- Helpful if browser-specific screenshot paths are insufficient or if we need captures from Codex, Google AI Studio, Figma, or another desktop app.
- Not required for normal local web QA because Playwright/browser tooling is better for browser work.

Install:

```bash
python /Users/_iggnat_/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py --repo openai/skills --path skills/.curated/screenshot
```

Then restart Codex.

## Not Recommended Right Now

- `playwright-interactive`: potentially strong, but it requires `js_repl` and extra session setup. We already have `node_repl` and local Playwright scripts. Avoid unless browser iteration becomes the main bottleneck.
- Figma skills: useful only if a Figma MCP/server and target file are available. For this hackathon, use existing `frontend-design` first and ask the user before switching design workflow into Figma.
- `vercel-deploy`, `netlify-deploy`, `render-deploy`, `cloudflare-deploy`: install only after we choose a deployment target.
- Security skills: useful for production hardening, not a six-hour prototype priority unless we expose sensitive data or auth.
- `jupyter-notebook`, `pdf`, `speech`, `transcribe`: not relevant to the current app unless the product idea changes.

## Current Recommendation

`playwright` is installed. Use `frontend-design` guidance for COS Ambient Glass implementation. Consider `chatgpt-apps` only if MCP Apps becomes part of the chosen idea. Skip deployment and extra design-tool skills until a concrete need appears.
