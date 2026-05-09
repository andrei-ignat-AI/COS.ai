# Engineering Guidance

This file separates hard rules from softer operating preferences. Do not treat every note here as a rigid law; use judgment, but keep the intent alive.

## Hard Rules

- For every component, script, or meaningful subsystem we write, create or update a Markdown note under `docs/code/`.
- After every larger implementation milestone, run the relevant focused verification and make a git commit.
- Always consult local docs and schemas before implementing protocol-sensitive work.
- For the current COS.ai build, read `docs/agent/PROJECT-SPECIFICS.md` and execute only one chunk from `docs/agent/ACTION-CHUNKS.md` at a time.
- For UI work, read `DESIGN.md` and `docs/agent/UI-DESIGN-SYSTEM.md` before editing.
- Ask the user before changing product scope, adding live/paid APIs, or introducing a new protocol boundary not required by the current chunk.
- Keep `docs/agent/STATUS.md` current after milestones.
- Keep `docs/agent/ENVIRONMENT.md` current after dependency, command, path, or tooling changes.

## Documentation Practice

`docs/code/` is the working memory for implementation details. Each note should answer:

- What this component/script does.
- Where the code lives.
- Why the current design was chosen.
- How it connects to the rest of the system.
- Any traps, liabilities, or future follow-ups.

Prefer short notes updated often over polished essays written too late.

## Engineering Heuristics

- Build modular code that Codex can understand quickly after compaction.
- Treat the deterministic golden path as the demo safety net. Do not make Gemini required before the fallback works.
- Build the COS.ai UI as a trusted component catalog, not a set of one-off static pages or model-generated CSS.
- Prefer top-down clarity: know how frontend, backend, protocol messages, models, and validation connect before diving deep.
- Dive deep while implementing one section, then zoom out frequently to check system fit.
- If a solution starts expanding into hundreds of unnecessary lines, simplify before continuing.
- If stuck in the same loop too long, stop repeating the same fix. Re-read docs, inspect assumptions, pivot, or ask the user to choose between real alternatives.
- Write code that works and does the job. Do not overbuild future-proof abstractions for a six-hour hackathon unless they remove immediate complexity.

## Comments And Notes

- Use code comments only where they prevent future confusion.
- Use `docs/code/` for broader rationale, decisions, and “future me” context.
- When a component has a known liability, document it immediately instead of hoping it will be remembered.

## Agentic Mindset

- Keep a live mental map of goal, stack, protocols, frontend, backend, model, validation, and demo story.
- Prefer designs that make Gemini 2.5 Flash's job easy: explicit schemas, small prompts, constrained outputs, and validation.
- Use Google/Gemini tooling where it helps the sponsor-aligned demo, but do not force it where the scaffold already gives us a faster path.
- Invite external help when it has leverage: Google Stitch or Claude design can help with visual direction if frontend design becomes the bottleneck.

## Verification Heuristic

- Run focused verification after substantial feature work, architecture decisions, dependency changes, and demo checkpoints.
- Do not run the full smoke suite for tiny variable-name or copy tweaks.
- Before claiming a milestone is safe, check `docs/agent/VERIFICATION.md` and choose the smallest verification set that proves the change.
