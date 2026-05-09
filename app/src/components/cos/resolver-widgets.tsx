import {
  Bell,
  Car,
  CheckCircle2,
  Dumbbell,
  Mail,
  ShieldAlert,
  Trophy,
  Utensils,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  finalPlanLines,
  isResolverComplete,
  type CosResolverDecisionState,
  type ResolverDataModel,
  type ResolverWidget,
} from "@/lib/cos";
import { RulePill, SourceBadge, WidgetTitle } from "./core-widgets";

type PlanAwareProps = {
  planWidget?: ResolverWidget;
};

type MealOptionShelfProps = PlanAwareProps & {
  data: ResolverDataModel;
  selectedMealId: string | null;
  onSelect: (mealId: string) => void;
};

type WorkoutRecoveryCardProps = PlanAwareProps & {
  data: ResolverDataModel;
  selected: boolean;
  onChoose: () => void;
};

type TicketGuardrailCardProps = PlanAwareProps & {
  data: ResolverDataModel;
  armed: boolean;
  onArm: () => void;
};

type EmailApprovalDiffProps = PlanAwareProps & {
  data: ResolverDataModel;
  approved: boolean;
  onApprove: () => void;
};

type BillReminderCardProps = PlanAwareProps & {
  data: ResolverDataModel;
  snoozed: boolean;
  onSnooze: () => void;
};

type FinalPlanCardProps = PlanAwareProps & {
  data: ResolverDataModel;
  decisions: CosResolverDecisionState;
  onFinalize: () => void;
};

function GeneratedReason({ planWidget }: PlanAwareProps) {
  if (!planWidget) return null;

  return (
    <div className="mt-4 rounded-3xl border border-[color:var(--cos-cobalt-border)] bg-[color:var(--cos-cobalt-soft)] p-3 text-sm leading-6 text-[color:var(--cos-soft)]">
      <span className="font-semibold text-[color:var(--cos-cobalt)]">
        Generated placement:
      </span>{" "}
      {planWidget.reason}
    </div>
  );
}

function StatusPill({
  active,
  label,
}: {
  active: boolean;
  label: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold",
        active
          ? "border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-emerald-soft)] text-[color:var(--cos-emerald)]"
          : "border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] text-[color:var(--cos-muted)]",
      )}
    >
      <CheckCircle2 className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}

export function MealOptionShelf({
  data,
  selectedMealId,
  onSelect,
  planWidget,
}: MealOptionShelfProps) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-nutrition-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-4 xl:col-span-5">
      <WidgetTitle
        eyebrow="Nutrition resolver"
        icon="utensils"
        title={planWidget?.title ?? "Choose meal"}
        tone="nutrition"
      />
      <p className="mt-3 text-sm leading-6 text-[color:var(--cos-muted)]">
        {planWidget?.copy ??
          "Dinner is not planned. Choose a fast pantry meal that closes the protein gap before kickoff."}
      </p>
      <div className="mt-5 grid gap-3 xl:grid-cols-3">
        {data.meals.map((meal) => {
          const selected = selectedMealId === meal.id;
          return (
            <button
              aria-pressed={selected}
              className={cn(
                "min-h-36 rounded-[1.5rem] border p-4 text-left transition hover:scale-[0.99]",
                selected
                  ? "border-[color:var(--cos-nutrition-border)] bg-[color:var(--cos-nutrition-soft)]"
                  : "border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)]",
              )}
              key={meal.id}
              onClick={() => onSelect(meal.id)}
              type="button"
            >
              <div className="flex items-start justify-between gap-3">
                <Utensils className="h-5 w-5 text-[color:var(--cos-nutrition)]" />
                <StatusPill active={selected} label={selected ? "Selected" : "Option"} />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-[color:var(--cos-text)]">
                {meal.name}
              </h3>
              <p className="mt-2 text-sm leading-5 text-[color:var(--cos-muted)]">
                {meal.proteinGrams}g protein · {meal.calories} kcal ·{" "}
                {meal.prepMinutes} min
              </p>
              <p className="cos-clamp-2 mt-2 text-xs leading-5 text-[color:var(--cos-muted)]">
                {meal.fit}
              </p>
            </button>
          );
        })}
      </div>
      <div className="mt-4">
        <SourceBadge source={data.sources.macros} />
      </div>
      <GeneratedReason planWidget={planWidget} />
    </section>
  );
}

export function WorkoutRecoveryCard({
  data,
  selected,
  onChoose,
  planWidget,
}: WorkoutRecoveryCardProps) {
  const health = data.dashboard.health;

  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-health-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-3">
      <WidgetTitle
        eyebrow="Recovery guardrail"
        icon="activity"
        title={planWidget?.title ?? "Lighter workout"}
        tone="health"
      />
      <div className="mt-5 space-y-3">
        <div className="rounded-3xl bg-[color:var(--cos-glass-strong)] p-4">
          <p className="text-sm text-[color:var(--cos-muted)]">Original</p>
          <p className="mt-1 text-xl font-semibold">45-min strength at 19:00</p>
        </div>
        <div className="rounded-3xl border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] p-4">
          <p className="text-sm text-[color:var(--cos-muted)]">Suggested</p>
          <p className="mt-1 text-xl font-semibold text-[color:var(--cos-amber)]">
            30-min lighter session
          </p>
          <p className="mt-2 text-sm leading-5 text-[color:var(--cos-muted)]">
            Sleep {health.sleepDuration}, resting HR +{health.restingHeartRateDeltaBpm},
            HRV {health.hrvTrend}. Wellness guidance only.
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <RulePill>{data.rules.health}</RulePill>
        <SourceBadge compact source={health.source} />
      </div>
      <button
        aria-pressed={selected}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[color:var(--cos-amber)] px-4 py-2 font-semibold text-[color:var(--cos-on-amber)] transition hover:scale-[0.99]"
        onClick={onChoose}
        type="button"
      >
        <Dumbbell className="h-5 w-5" />
        {selected ? "Lighter workout selected" : "Choose lighter workout"}
      </button>
      <GeneratedReason planWidget={planWidget} />
    </section>
  );
}

export function TicketGuardrailCard({
  data,
  armed,
  onArm,
  planWidget,
}: TicketGuardrailCardProps) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-sport-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-3">
      <WidgetTitle
        eyebrow="PSV FanFeed Mock"
        icon="trophy"
        title={planWidget?.title ?? "Ticket watch"}
        tone="sport"
      />
      <div className="mt-5 rounded-3xl border border-[color:var(--cos-sport-border)] bg-[color:var(--cos-sport-soft)] p-4">
        <p className="text-3xl font-semibold text-[color:var(--cos-sport)]">
          {data.ticket.seatsLabel}
        </p>
        <p className="mt-1 text-lg text-[color:var(--cos-soft)]">
          {data.ticket.priceLabel} · {data.ticket.ruleLabel}
        </p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <RulePill>{data.rules.tickets}</RulePill>
        <SourceBadge compact source={data.sources.tickets} />
      </div>
      <button
        aria-pressed={armed}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[color:var(--cos-sport-border)] bg-[color:var(--cos-glass-strong)] px-4 py-2 font-semibold text-[color:var(--cos-sport)] transition hover:scale-[0.99]"
        onClick={onArm}
        type="button"
      >
        <Bell className="h-5 w-5" />
        {armed ? "Ticket watch armed" : "Arm ticket watch"}
      </button>
      <GeneratedReason planWidget={planWidget} />
    </section>
  );
}

export function EmailApprovalDiff({
  data,
  approved,
  onApprove,
  planWidget,
}: EmailApprovalDiffProps) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-inbox-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Inbox Provider Mock"
        icon="mail"
        title={planWidget?.title ?? "Landlord email"}
        tone="inbox"
      />
      <div className="mt-5 grid gap-3">
        <div className="rounded-3xl bg-black/25 p-4">
          <p className="text-xs font-semibold uppercase text-[color:var(--cos-muted)]">
            Original
          </p>
          <p className="mt-2 text-sm leading-6 text-[color:var(--cos-soft)]">
            {data.draftEmail.original}
          </p>
        </div>
        <div className="rounded-3xl border border-[color:var(--cos-inbox-border)] bg-[color:var(--cos-inbox-soft)] p-4">
          <p className="text-xs font-semibold uppercase text-[color:var(--cos-inbox)]">
            Draft
          </p>
          <p className="mt-2 text-sm leading-6 text-[color:var(--cos-soft)]">
            {data.draftEmail.draft}
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <RulePill>{data.rules.email}</RulePill>
        <SourceBadge compact source={data.sources.inbox} />
      </div>
      <button
        aria-pressed={approved}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[color:var(--cos-amber)] px-4 py-2 font-semibold text-[color:var(--cos-on-amber)] transition hover:scale-[0.99]"
        onClick={onApprove}
        type="button"
      >
        <Mail className="h-5 w-5" />
        {approved ? "Draft approved in demo" : "Approve landlord email"}
      </button>
      <GeneratedReason planWidget={planWidget} />
    </section>
  );
}

export function BillReminderCard({
  data,
  snoozed,
  onSnooze,
  planWidget,
}: BillReminderCardProps) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-finance-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="AutoCare Ledger Mock"
        icon="wallet"
        title={planWidget?.title ?? "Car invoice"}
        tone="finance"
      />
      <div className="mt-5 rounded-3xl border border-[color:var(--cos-finance-border)] bg-[color:var(--cos-finance-soft)] p-4">
        <p className="text-3xl font-semibold text-[color:var(--cos-finance)]">
          {data.bill.amountLabel}
        </p>
        <p className="mt-1 text-lg text-[color:var(--cos-soft)]">
          {data.bill.dueLabel} · {data.bill.expectedRangeLabel}
        </p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <RulePill>{data.rules.money}</RulePill>
        <SourceBadge compact source={data.sources.car} />
      </div>
      <button
        aria-pressed={snoozed}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[color:var(--cos-finance-border)] bg-[color:var(--cos-glass-strong)] px-4 py-2 font-semibold text-[color:var(--cos-finance)] transition hover:scale-[0.99]"
        onClick={onSnooze}
        type="button"
      >
        <Car className="h-5 w-5" />
        {snoozed ? "Reminder queued" : "Snooze car invoice"}
      </button>
      <GeneratedReason planWidget={planWidget} />
    </section>
  );
}

export function FinalPlanCard({
  data,
  decisions,
  onFinalize,
  planWidget,
}: FinalPlanCardProps) {
  const complete = isResolverComplete(decisions);
  const lines = finalPlanLines(decisions, data.meals);

  return (
    <section className="cos-widget-card rounded-[2rem] border-2 border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-panel)] p-6 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
      <WidgetTitle
        eyebrow="Final plan"
        icon="shield"
        title={decisions.finalized ? "Tonight is set" : (planWidget?.title ?? "Finalize tonight")}
        tone="emerald"
      />
      <div className="mt-5 grid gap-3 xl:grid-cols-2">
        {lines.map((line) => (
          <div
            className="flex items-start gap-3 rounded-3xl border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] p-4"
            key={line}
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--cos-emerald)]" />
            <p className="text-sm leading-6 text-[color:var(--cos-soft)]">{line}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <RulePill>No money spent automatically.</RulePill>
        <RulePill>No email sent automatically.</RulePill>
        <RulePill>No calendar edited automatically.</RulePill>
      </div>
      <button
        className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[color:var(--cos-emerald)] px-5 py-3 text-base font-semibold text-[#03170d] transition hover:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
        disabled={!complete || decisions.finalized}
        onClick={onFinalize}
        type="button"
      >
        <ShieldAlert className="h-5 w-5" />
        {decisions.finalized
          ? "Plan finalized"
          : complete
            ? "Finalize plan"
            : "Complete approvals first"}
      </button>
      <GeneratedReason planWidget={planWidget} />
    </section>
  );
}
