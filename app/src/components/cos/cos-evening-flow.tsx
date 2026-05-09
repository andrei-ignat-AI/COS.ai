"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Home, Loader2, Radio } from "lucide-react";
import {
  completeResolverWidgetPlan,
  getDefaultResolverWidgetPlan,
  getInitialResolverDecisions,
  getResolverDataModel,
  initialResolverNotifications,
  isResolverComplete,
  type CosDemoStage,
  type CosNotificationEvent,
  type CosResolverDecisionState,
  type ResolverDataModel,
  type ResolverWidget,
  type ResolverWidgetPlan,
  type WidgetPlanApiResponse,
} from "@/lib/cos";
import {
  AmbientWidgetGrid,
  MomentCanvas,
  PreferenceDock,
  RulePill,
  SourceBadge,
  TimelineRail,
} from "./core-widgets";
import {
  BillReminderCard,
  EmailApprovalDiff,
  FinalPlanCard,
  MealOptionShelf,
  TicketGuardrailCard,
  WorkoutRecoveryCard,
} from "./resolver-widgets";

function notification(
  label: string,
  detail: string,
  tone: CosNotificationEvent["tone"] = "cobalt",
): CosNotificationEvent {
  return {
    id: `${Date.now()}-${label.toLowerCase().replaceAll(" ", "-")}`,
    label,
    detail,
    tone,
  };
}

function stageMode(stage: CosDemoStage) {
  if (stage === "collision") return "Evening Collision";
  if (stage === "resolver") return "Generated Evening Resolver";
  return "Final Plan";
}

export function CosEveningFlow() {
  const data = useMemo(() => getResolverDataModel(), []);
  const [stage, setStage] = useState<CosDemoStage>("collision");
  const [preferences, setPreferences] = useState(data.dashboard.preferences);
  const [decisions, setDecisions] = useState<CosResolverDecisionState>(
    getInitialResolverDecisions(),
  );
  const [plan, setPlan] = useState<ResolverWidgetPlan | null>(null);
  const [loadingPlan, setLoadingPlan] = useState(false);
  const [notifications, setNotifications] = useState<CosNotificationEvent[]>(
    initialResolverNotifications(data.dashboard.preferences),
  );

  function addNotification(
    label: string,
    detail: string,
    tone: CosNotificationEvent["tone"] = "cobalt",
  ) {
    setNotifications((current) => [notification(label, detail, tone), ...current]);
  }

  function updateDecisions(
    patch: Partial<CosResolverDecisionState>,
    label: string,
    detail: string,
    tone: CosNotificationEvent["tone"] = "cobalt",
  ) {
    setDecisions((current) => ({ ...current, ...patch }));
    addNotification(label, detail, tone);
  }

  function updatePreferences(next: typeof preferences) {
    setPreferences(next);
    addNotification(
      "Display adapted",
      `Large text ${next.largeText ? "on" : "off"}, high contrast ${next.highContrast ? "on" : "off"}, focus mode ${next.focusMode ? "on" : "off"}.`,
      "cobalt",
    );
  }

  async function generateResolverSurface() {
    setLoadingPlan(true);
    addNotification(
      "Planner requested",
      "Gemini is choosing an allowlisted widget order and copy for this moment.",
      "amber",
    );

    try {
      const response = await fetch("/api/cos/widget-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage: "resolver" }),
      });
      const payload = (await response.json()) as WidgetPlanApiResponse;
      const nextPlan = completeResolverWidgetPlan(payload.plan);
      setPlan(nextPlan);
      addNotification(
        payload.source === "gemini" ? "Gemini widget plan" : "Fallback widget plan",
        payload.reason ?? nextPlan.auditNote,
        payload.source === "gemini" ? "emerald" : "amber",
      );
    } catch (error) {
      const nextPlan = getDefaultResolverWidgetPlan(
        error instanceof Error ? error.message : "Client planner fallback.",
      );
      setPlan(nextPlan);
      addNotification("Fallback widget plan", nextPlan.auditNote, "amber");
    } finally {
      setLoadingPlan(false);
      setStage("resolver");
    }
  }

  const timeline = data.dashboard.timeline.map((item) => {
    if (item.id === "timeline-dinner-open" && decisions.selectedMealId) {
      const meal = data.meals.find((candidate) => candidate.id === decisions.selectedMealId);
      return {
        ...item,
        title: "Dinner selected",
        detail: meal
          ? `${meal.name} covers ${meal.proteinGrams}g protein in ${meal.prepMinutes} minutes.`
          : item.detail,
        status: "resolved" as const,
      };
    }

    if (item.id !== "timeline-dinner-open" && item.title.includes("Workout")) {
      return {
        ...item,
        title:
          decisions.workoutChoice === "lighter"
            ? "Lighter workout selected"
            : item.title,
        detail:
          decisions.workoutChoice === "lighter"
            ? "30-minute recovery-aware session protects PSV kickoff."
            : item.detail,
        status:
          decisions.workoutChoice === "lighter"
            ? ("resolved" as const)
            : item.status,
      };
    }

    return item;
  });

  const activePlan = plan ?? getDefaultResolverWidgetPlan();
  const planWidgets = activePlan.widgets;
  const meta = {
    ...data.dashboard.meta,
    mode: stageMode(stage),
  };

  return (
    <MomentCanvas
      meta={meta}
      notifications={notifications}
      preferences={preferences}
      sidebarCopy="Every decision below updates state locally and writes a visible notification. Gemini only controls safe widget composition metadata."
      sidebarTitle={
        stage === "collision"
          ? "Collision center"
          : stage === "resolver"
            ? "Generated UI trace"
            : "Plan receipts"
      }
      sourceBadges={data.dashboard.sourceBadges}
    >
      {stage === "collision" ? (
        <CollisionView
          data={data}
          loadingPlan={loadingPlan}
          onGenerate={generateResolverSurface}
        />
      ) : stage === "resolver" ? (
        <ResolverView
          data={data}
          decisions={decisions}
          onFinalize={() => {
            if (!isResolverComplete(decisions)) return;
            updateDecisions(
              { finalized: true },
              "Plan finalized",
              "Final plan locked in demo state. No external action executed.",
              "emerald",
            );
            setStage("final");
          }}
          onSelectMeal={(mealId) => {
            const meal = data.meals.find((candidate) => candidate.id === mealId);
            updateDecisions(
              { selectedMealId: mealId },
              "Meal selected",
              meal
                ? `${meal.name} selected: ${meal.proteinGrams}g protein, ${meal.prepMinutes} min.`
                : "Meal selected.",
              "nutrition",
            );
          }}
          onApproveEmail={() =>
            updateDecisions(
              { landlordEmailApproved: true },
              "Email draft approved",
              "Landlord reply approved in demo state. No real email sent.",
              "inbox",
            )
          }
          onArmTicketWatch={() =>
            updateDecisions(
              { ticketWatchArmed: true },
              "Ticket watch armed",
              "COS will alert under EUR 75. No purchase can happen automatically.",
              "sport",
            )
          }
          onChooseWorkout={() =>
            updateDecisions(
              { workoutChoice: "lighter" },
              "Workout shifted",
              "Lighter recovery-aware workout selected.",
              "health",
            )
          }
          onSnoozeCar={() =>
            updateDecisions(
              { carInvoiceSnoozed: true },
              "Car bill snoozed",
              "Reminder queued for tomorrow. No payment made.",
              "finance",
            )
          }
          plan={activePlan}
          preferences={preferences}
          setPreferences={updatePreferences}
          timeline={timeline}
          widgets={planWidgets}
        />
      ) : (
        <FinalView
          data={data}
          decisions={decisions}
          onReplay={() => {
            setDecisions(getInitialResolverDecisions());
            setPlan(null);
            setNotifications(initialResolverNotifications(preferences));
            setStage("collision");
          }}
          preferences={preferences}
          setPreferences={updatePreferences}
        />
      )}
    </MomentCanvas>
  );
}

function CollisionView({
  data,
  loadingPlan,
  onGenerate,
}: {
  data: ResolverDataModel;
  loadingPlan: boolean;
  onGenerate: () => void;
}) {
  return (
    <AmbientWidgetGrid focusMode={false}>
      <section className="cos-widget-card cos-action-required rounded-[2rem] border-2 border-[color:var(--cos-amber)] bg-[color:var(--cos-panel)] p-6 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
        <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr] xl:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] px-4 py-2 text-sm font-semibold text-[color:var(--cos-amber)]">
              <Radio className="h-4 w-4" />
              System event
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-[color:var(--cos-text)]">
              COS.ai detected an Evening Collision.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[color:var(--cos-muted)]">
              The resolver needs to balance dinner, low recovery, workout,
              PSV kickoff, landlord email approval, a car invoice, and a PSV
              ticket guardrail.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-[color:var(--cos-glass-border)] bg-black/25 p-5">
            <p className="text-lg font-semibold text-[color:var(--cos-text)]">
              Why generate UI now?
            </p>
            <div className="mt-4 grid gap-3">
              {[
                "Dinner not planned while protein is short by 58g.",
                "Recovery is low: sleep 5h52m, resting HR +8 bpm.",
                "Workout is planned at 19:00 before PSV kickoff at 20:00.",
                "Email, tickets, car invoice all need approval boundaries.",
              ].map((line) => (
                <div
                  className="rounded-2xl bg-[color:var(--cos-glass-strong)] p-3 text-sm leading-6 text-[color:var(--cos-muted)]"
                  key={line}
                >
                  {line}
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <RulePill>{data.rules.email}</RulePill>
              <RulePill>{data.rules.money}</RulePill>
              <RulePill>{data.rules.health}</RulePill>
            </div>
            <button
              className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[color:var(--cos-amber)] px-5 py-3 text-base font-semibold text-[color:var(--cos-on-amber)] transition hover:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
              disabled={loadingPlan}
              onClick={onGenerate}
              type="button"
            >
              {loadingPlan ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <ArrowRight className="h-5 w-5" />
              )}
              {loadingPlan ? "Generating resolver surface" : "Generate resolver surface"}
            </button>
          </div>
        </div>
      </section>
    </AmbientWidgetGrid>
  );
}

function ResolverView({
  data,
  decisions,
  onApproveEmail,
  onArmTicketWatch,
  onChooseWorkout,
  onFinalize,
  onSelectMeal,
  onSnoozeCar,
  plan,
  preferences,
  setPreferences,
  timeline,
  widgets,
}: {
  data: ResolverDataModel;
  decisions: CosResolverDecisionState;
  onApproveEmail: () => void;
  onArmTicketWatch: () => void;
  onChooseWorkout: () => void;
  onFinalize: () => void;
  onSelectMeal: (mealId: string) => void;
  onSnoozeCar: () => void;
  plan: ResolverWidgetPlan;
  preferences: ReturnType<typeof getResolverDataModel>["dashboard"]["preferences"];
  setPreferences: (preferences: ReturnType<typeof getResolverDataModel>["dashboard"]["preferences"]) => void;
  timeline: ReturnType<typeof getResolverDataModel>["dashboard"]["timeline"];
  widgets: ResolverWidget[];
}) {
  return (
    <AmbientWidgetGrid focusMode={preferences.focusMode}>
      <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-cobalt-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="font-[family-name:var(--font-code)] text-sm font-semibold uppercase text-[color:var(--cos-cobalt)]">
              Generated UI proof
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[color:var(--cos-text)]">
              {plan.summary}
            </h2>
            <p className="mt-2 text-sm text-[color:var(--cos-muted)]">
              Planner: {plan.generatedBy}. The model controls order and copy;
              React renders trusted widgets.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {widgets.map((widget) => (
              <span
                className="rounded-full border border-[color:var(--cos-glass-border)] bg-black/25 px-3 py-2 text-xs font-semibold text-[color:var(--cos-muted)]"
                key={widget.component}
              >
                {widget.priority}. {widget.component}
              </span>
            ))}
          </div>
        </div>
      </section>

      {widgets.map((widget) => {
        switch (widget.component) {
          case "TimelineRail":
            return <TimelineRail items={timeline} key={widget.component} />;
          case "MealOptionShelf":
            return (
              <MealOptionShelf
                data={data}
                key={widget.component}
                onSelect={onSelectMeal}
                planWidget={widget}
                selectedMealId={decisions.selectedMealId}
              />
            );
          case "WorkoutRecoveryCard":
            return (
              <WorkoutRecoveryCard
                data={data}
                key={widget.component}
                onChoose={onChooseWorkout}
                planWidget={widget}
                selected={decisions.workoutChoice === "lighter"}
              />
            );
          case "TicketGuardrailCard":
            return (
              <TicketGuardrailCard
                armed={decisions.ticketWatchArmed}
                data={data}
                key={widget.component}
                onArm={onArmTicketWatch}
                planWidget={widget}
              />
            );
          case "EmailApprovalDiff":
            return (
              <EmailApprovalDiff
                approved={decisions.landlordEmailApproved}
                data={data}
                key={widget.component}
                onApprove={onApproveEmail}
                planWidget={widget}
              />
            );
          case "BillReminderCard":
            return (
              <BillReminderCard
                data={data}
                key={widget.component}
                onSnooze={onSnoozeCar}
                planWidget={widget}
                snoozed={decisions.carInvoiceSnoozed}
              />
            );
          case "FinalPlanCard":
            return (
              <FinalPlanCard
                data={data}
                decisions={decisions}
                key={widget.component}
                onFinalize={onFinalize}
                planWidget={widget}
              />
            );
          default:
            return null;
        }
      })}

      <PreferenceDock onChange={setPreferences} preferences={preferences} />
    </AmbientWidgetGrid>
  );
}

function FinalView({
  data,
  decisions,
  onReplay,
  preferences,
  setPreferences,
}: {
  data: ResolverDataModel;
  decisions: CosResolverDecisionState;
  onReplay: () => void;
  preferences: ReturnType<typeof getResolverDataModel>["dashboard"]["preferences"];
  setPreferences: (preferences: ReturnType<typeof getResolverDataModel>["dashboard"]["preferences"]) => void;
}) {
  return (
    <AmbientWidgetGrid focusMode={preferences.focusMode}>
      <FinalPlanCard data={data} decisions={decisions} onFinalize={() => undefined} />
      <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
        <h2 className="text-3xl font-semibold text-[color:var(--cos-text)]">
          Demo receipts
        </h2>
        <p className="mt-3 text-lg leading-8 text-[color:var(--cos-muted)]">
          COS.ai generated the resolver surface, collected human approvals,
          updated the visible plan, and ended with no real email sent, no
          payment made, no ticket bought, and no calendar edited.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {data.dashboard.sourceBadges.slice(0, 6).map((source) => (
            <SourceBadge compact key={source.source} source={source} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] px-5 py-2 font-semibold text-[color:var(--cos-soft)]"
            href="/"
          >
            <Home className="h-5 w-5" />
            Home
          </Link>
          <button
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[color:var(--cos-amber)] px-5 py-2 font-semibold text-[color:var(--cos-on-amber)]"
            onClick={onReplay}
            type="button"
          >
            Replay collision
          </button>
        </div>
      </section>
      <PreferenceDock onChange={setPreferences} preferences={preferences} />
    </AmbientWidgetGrid>
  );
}
