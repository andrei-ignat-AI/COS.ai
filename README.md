# COS.ai

COS.ai is a Generative UI prototype for the Eindhoven Generative UI Global Hackathon. It presents a household operating system that adapts the interface to the person using it.

The demo is not a chat wrapper. Gemini plans a safe, allowlisted widget composition at runtime, and React renders trusted components.

## Demo Routes

- `/` - persona launcher for Ignat, George, and Marta.
- `/evening` - Ignat's evening plan: dinner, workout, PSV kickoff, tickets, email, and car invoice.
- `/george` - George's markets/news/portfolio command center. Click `Yes, open overview` to generate the chart-heavy top stocks view.
- `/marta` - Marta's calmer household care overview.

## How It Works

```text
Browser
  |
  v
Next.js / React UI
  |
  +-- trusted COS.ai widget catalog
  |
  +-- deterministic fake household data
  |
  +-- POST /api/cos/widget-plan
        |
        +-- Gemini 2.5 Flash-Lite via Google Vertex Express
        +-- Zod validation
        +-- deterministic fallback if the model/API fails
        |
        v
      safe widget plan
        |
        v
      React renders allowlisted widgets only
```

Gemini can choose widget order, titles, copy, priorities, and layout intent. It cannot emit raw HTML/CSS, arbitrary components, real trades, emails, payments, calendar edits, or external API actions.

## Requirements

- Node.js `24.9.0` preferred.
- npm.
- Optional but recommended: Google API key for Vertex Express / Gemini.

On this machine, prefer Homebrew Node:

```bash
PATH=/opt/homebrew/bin:$PATH node --version
```

## Setup

```bash
cd app
PATH=/opt/homebrew/bin:$PATH npm install
cp .env.example .env
```

Edit `app/.env`:

```bash
GOOGLE_API_KEY=your_google_api_key_here
GOOGLE_GENAI_USE_VERTEXAI=true
GEMINI_MODEL=gemini-2.5-flash-lite
```

The app still works without a key by using deterministic fallback widget plans.

## Run Locally

From the repository root:

```bash
cd app
PATH=/opt/homebrew/bin:$PATH npm run dev
```

Open:

```text
http://localhost:3000
```

If a dev server is already running, just refresh the browser after code changes.

## Suggested Demo Script

1. Open `http://localhost:3000`.
2. Show that COS.ai offers different surfaces for Ignat, George, and Marta.
3. Click `Ignat · Evening plan`.
4. Click `Build tonight's plan`.
5. Choose a meal, choose the lighter workout, arm ticket watch, approve the landlord email draft, snooze the car invoice, and finalize the plan.
6. Go back home and click `George · Markets and news`.
7. Click `Yes, open overview` to generate the top stocks chart surface.
8. Optionally show Marta's care overview as the third persona.

## Verification

Run focused checks from `app/`:

```bash
PATH=/opt/homebrew/bin:$PATH npm run check:cos-fixtures
PATH=/opt/homebrew/bin:$PATH npm run build
PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit
```

With the dev server running:

```bash
PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000
PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/evening
PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/george
PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/marta
```

## Key Files

- `app/src/app/page.tsx` - home/persona launcher.
- `app/src/app/evening/page.tsx` - Ignat route.
- `app/src/app/george/page.tsx` - George route.
- `app/src/app/marta/page.tsx` - Marta route.
- `app/src/app/api/cos/widget-plan/route.ts` - Gemini widget planner API.
- `app/src/lib/cos/evening-scenario.json` - deterministic fake household scenario.
- `app/src/lib/cos/persona-model.ts` - persona data, schemas, fallback plans, planner prompts.
- `app/src/lib/cos/resolver-model.ts` - Ignat resolver data and planner model.
- `app/src/components/cos/` - trusted React widget catalog.
- `docs/code/` - implementation notes.
- `docs/agent/STATUS.md` - current build state and verified checks.

## Notes

- All market, news, household, health, ticket, email, and car data is fake deterministic demo data.
- The visible product UI avoids exposing planner internals. The safety and allowlist rules live in code and prompts.
- Raw Stitch handoff files are reference material only and are not required to run the app.

## How this repo was built

COS.ai was built with several AI coding agents working in parallel. The repository is set up for that way of working:
- [`AGENTS.md`](AGENTS.md) holds the shared agent instructions and reading order.
- [`docs/agent/`](docs/agent/) holds the project brief, build order, environment, stack map and verification checklist that agents read before acting.
- [`WORKFLOWS.md`](WORKFLOWS.md) holds the repeatable workflows.
