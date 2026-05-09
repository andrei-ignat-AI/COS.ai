# Evening Resolver Flow

Code:

- `app/src/app/evening/page.tsx`
- `app/src/components/cos/cos-evening-flow.tsx`
- `app/src/components/cos/resolver-widgets.tsx`
- `app/src/lib/cos/resolver-model.ts`
- `app/src/app/api/cos/widget-plan/route.ts`

Purpose:

Provide the demo-critical generative UI proof. The home screen routes into `/evening`, where COS.ai detects the evening collision, requests a safe widget plan from Gemini when configured, renders a trusted React resolver surface, records every click in the notification center, and produces a final plan.

Flow:

1. `/` home screen shows the simple COS.ai wall OS and CTA.
2. `Simulate evening collision` navigates to `/evening`.
3. `collision` stage explains the household conflict and approval rules.
4. `Generate resolver surface` calls `POST /api/cos/widget-plan`.
5. `resolver` stage renders the allowlisted widget plan.
6. User chooses meal, lighter workout, ticket watch, email approval, car invoice snooze, and accessibility toggles.
7. `FinalPlanCard` enables `Finalize plan` only when the required choices are complete.
8. `final` stage shows receipts: no money spent, no email sent, no ticket bought, no calendar edited.

Gemini boundary:

- API route supports three auth modes:
  - Vertex Express: `GOOGLE_GENAI_USE_VERTEXAI=true` plus `GOOGLE_API_KEY`.
  - Full Vertex/ADC: `GOOGLE_GENAI_USE_VERTEXAI=true`, `GOOGLE_CLOUD_PROJECT`, and optional `GOOGLE_CLOUD_LOCATION`.
  - Gemini Developer API fallback: `GEMINI_API_KEY || GOOGLE_API_KEY` without Vertex mode.
- Model defaults to `GEMINI_MODEL || gemini-2.5-flash-lite`.
- Gemini receives fake household feeds, user rules, and the allowlisted widget catalog.
- Gemini may choose widget order, priority, size, title, copy, and reason.
- Gemini may not define raw HTML, CSS, Tailwind, arbitrary component names, external calls, purchases, emails, or calendar edits.
- Output is validated by `resolverWidgetPlanSchema`.
- Missing key, failed call, invalid JSON, or invalid schema returns a visible deterministic fallback plan.
- The same API route also serves persona-specific George/Marta plans; Ignat requests remain backwards-compatible when no `personaId` is provided.

Trusted widget allowlist:

- `TimelineRail`
- `MealOptionShelf`
- `WorkoutRecoveryCard`
- `TicketGuardrailCard`
- `EmailApprovalDiff`
- `BillReminderCard`
- `FinalPlanCard`

State and interaction rules:

- `CosDemoStage` is `collision | resolver | final`.
- `CosResolverDecisionState` stores local demo decisions only.
- `CosNotificationEvent` feeds the compact notification center in `MomentCanvas`.
- Every interaction updates visible UI state and prepends a notification event.
- Preference changes are local-only but visibly alter the shell through existing COS CSS classes.

Verification:

- `cd app && PATH=/opt/homebrew/bin:$PATH npm run check:cos-fixtures`
- `cd app && PATH=/opt/homebrew/bin:$PATH npx tsc --noEmit`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run build`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000`
- `cd app && PATH=/opt/homebrew/bin:$PATH npm run audit:ui -- http://localhost:3000/evening`
- Browser/Playwright golden path:
  - click `Simulate evening collision`;
  - click `Generate resolver surface`;
  - choose `Chicken pita bowl`;
  - choose lighter workout;
  - arm ticket watch;
  - approve landlord email;
  - snooze car invoice;
  - toggle large text/high contrast;
  - finalize plan.

Liabilities / future notes:

- The current local `app/.env` uses Vertex Express mode and successfully returns Gemini-generated widget composition.
- Keep the deterministic fallback path visible; it is still the safety net for bad keys, quota failures, invalid JSON, or schema failures.
- The route proves generative UI by model-planned trusted composition, not by arbitrary generated markup.
- A future LangGraph/CopilotKit chunk should call the same widget-plan boundary or emit the same trusted plan shape.
- Do not add live email, ticket, calendar, car, or payment side effects before the demo path is locked.
