# Claude Project Memory

This repository centralizes project instructions in `AGENTS.md`.

Claude should read `AGENTS.md` first, then follow the compaction recovery order listed there. Do not duplicate the full rule set here; treat `AGENTS.md` as the cross-agent source of truth.

Current product direction lives in:

- `docs/agent/PROJECT-SPECIFICS.md`
- `docs/agent/ACTION-CHUNKS.md`
- `DESIGN.md`
- `docs/agent/UI-DESIGN-SYSTEM.md`

Do not skip those files after compaction or a new session.

Milestone rule: after setup changes, architecture changes, successful demo checkpoints, important debugging discoveries, or verification-status changes, update:

- `docs/agent/STATUS.md`
- `docs/agent/ENVIRONMENT.md` when installed tools, dependencies, paths, env vars, or commands changed

For repeatable workflows, read `WORKFLOWS.md`.
