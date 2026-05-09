import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AlertTriangle,
  CalendarDays,
  Car,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Clock,
  Dumbbell,
  HeartPulse,
  Mail,
  ShieldCheck,
  Sparkles,
  Trophy,
  Utensils,
  WalletCards,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  CosActionMeta,
  CosApprovalItem,
  CosAuditEntry,
  CosNotificationEvent,
  CosSignalTileModel,
  CosSourceMeta,
  CosTimelineItem,
  CosUiPreferences,
  CosWidgetTone,
} from "@/lib/cos";

export type CosIconName =
  | CosSignalTileModel["icon"]
  | "activity"
  | "alert"
  | "clock"
  | "shield"
  | "sparkles"
  | "trophy"
  | "wallet";

type MomentCanvasProps = {
  meta: {
    brand: string;
    subtitle: string;
    mode: string;
    location: string;
    time: string;
    sourceCode: string;
  };
  preferences: CosUiPreferences;
  sourceBadges: CosSourceMeta[];
  notifications?: CosNotificationEvent[];
  sidebarTitle?: string;
  sidebarCopy?: string;
  quickLinks?: Array<{ href: string; label: string }>;
  children: React.ReactNode;
};

type AmbientWidgetGridProps = {
  children: React.ReactNode;
  focusMode: boolean;
};

type SourceBadgeProps = {
  source: CosSourceMeta;
  compact?: boolean;
};

type RulePillProps = {
  children: React.ReactNode;
};

type SignalTileProps = CosSignalTileModel & {
  className?: string;
};

type TimelineRailProps = {
  items: CosTimelineItem[];
};

type HealthTrendTileProps = {
  sleepDuration: string;
  restingHeartRateDeltaBpm: number;
  hrvTrend: string;
  recoveryLabel: string;
  recommendation: string;
  source: CosSourceMeta;
};

type MacroWheelProps = {
  caloriesRemaining: number;
  proteinRemainingGrams: number;
  proteinTargetGrams: number;
  proteinProgressPercent: number;
  dinnerPlanned: boolean;
  mealTimeBudgetMinutes: number;
  bestMeal?: {
    name: string;
    proteinGrams: number;
    calories: number;
    prepMinutes: number;
    fit: string;
  };
  source: CosSourceMeta;
};

type ApprovalTrayProps = {
  items: CosApprovalItem[];
  onAction?: (action: CosActionMeta, item: CosApprovalItem) => void;
};

type AuditTrailRibbonProps = {
  entries: CosAuditEntry[];
};

type PreferenceDockProps = {
  preferences: CosUiPreferences;
  onChange: (preferences: CosUiPreferences) => void;
};

const iconMap: Record<CosIconName, LucideIcon> = {
  activity: Activity,
  alert: AlertTriangle,
  calendar: CalendarDays,
  car: Car,
  clock: Clock,
  dumbbell: Dumbbell,
  mail: Mail,
  shield: ShieldCheck,
  sparkles: Sparkles,
  trophy: Trophy,
  utensils: Utensils,
  wallet: WalletCards,
};

const toneClasses: Record<
  CosWidgetTone,
  {
    border: string;
    bg: string;
    text: string;
    node: string;
  }
> = {
  amber: {
    border: "border-[color:var(--cos-amber-border)]",
    bg: "bg-[color:var(--cos-amber-soft)]",
    text: "text-[color:var(--cos-amber)]",
    node: "bg-[color:var(--cos-amber)]",
  },
  cobalt: {
    border: "border-[color:var(--cos-cobalt-border)]",
    bg: "bg-[color:var(--cos-cobalt-soft)]",
    text: "text-[color:var(--cos-cobalt)]",
    node: "bg-[color:var(--cos-cobalt)]",
  },
  emerald: {
    border: "border-[color:var(--cos-emerald-border)]",
    bg: "bg-[color:var(--cos-emerald-soft)]",
    text: "text-[color:var(--cos-emerald)]",
    node: "bg-[color:var(--cos-emerald)]",
  },
  finance: {
    border: "border-[color:var(--cos-finance-border)]",
    bg: "bg-[color:var(--cos-finance-soft)]",
    text: "text-[color:var(--cos-finance)]",
    node: "bg-[color:var(--cos-finance)]",
  },
  health: {
    border: "border-[color:var(--cos-health-border)]",
    bg: "bg-[color:var(--cos-health-soft)]",
    text: "text-[color:var(--cos-health)]",
    node: "bg-[color:var(--cos-health)]",
  },
  inbox: {
    border: "border-[color:var(--cos-inbox-border)]",
    bg: "bg-[color:var(--cos-inbox-soft)]",
    text: "text-[color:var(--cos-inbox)]",
    node: "bg-[color:var(--cos-inbox)]",
  },
  neutral: {
    border: "border-[color:var(--cos-glass-border)]",
    bg: "bg-[color:var(--cos-glass-strong)]",
    text: "text-[color:var(--cos-muted)]",
    node: "bg-[color:var(--cos-muted)]",
  },
  nutrition: {
    border: "border-[color:var(--cos-nutrition-border)]",
    bg: "bg-[color:var(--cos-nutrition-soft)]",
    text: "text-[color:var(--cos-nutrition)]",
    node: "bg-[color:var(--cos-nutrition)]",
  },
  sport: {
    border: "border-[color:var(--cos-sport-border)]",
    bg: "bg-[color:var(--cos-sport-soft)]",
    text: "text-[color:var(--cos-sport)]",
    node: "bg-[color:var(--cos-sport)]",
  },
};

function confidenceLabel(confidence: number) {
  return `${Math.round(confidence * 100)}%`;
}

export function SourceBadge({ source, compact = false }: SourceBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-2 rounded-full border border-[color:var(--cos-glass-border)] bg-black/25 font-[family-name:var(--font-code)] text-[color:var(--cos-muted)]",
        compact ? "px-2.5 py-1 text-[0.68rem]" : "px-3 py-1.5 text-xs",
      )}
      title={`${source.source} · ${confidenceLabel(source.confidence)} confidence`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--cos-user-accent)]" />
      <span className="truncate">{source.source}</span>
      <span className="shrink-0 text-[color:var(--cos-soft)]">
        {confidenceLabel(source.confidence)}
      </span>
    </span>
  );
}

export function RulePill({ children }: RulePillProps) {
  return (
    <span className="cos-clamp-2 inline-flex rounded-full border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] px-3 py-1.5 text-xs font-semibold text-[color:var(--cos-amber)]">
      {children}
    </span>
  );
}

export function WidgetTitle({
  icon,
  tone,
  eyebrow,
  title,
}: {
  icon: CosIconName;
  tone: CosWidgetTone;
  eyebrow: string;
  title: string;
}) {
  const Icon = iconMap[icon];
  const toneClass = toneClasses[tone];

  return (
    <header className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="font-[family-name:var(--font-code)] text-xs font-semibold uppercase text-[color:var(--cos-muted)]">
          {eyebrow}
        </p>
        <h2 className="cos-card-title mt-2 text-2xl font-semibold leading-tight text-[color:var(--cos-text)]">
          {title}
        </h2>
      </div>
      <div
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
          toneClass.border,
          toneClass.bg,
        )}
      >
        <Icon className={cn("h-6 w-6", toneClass.text)} />
      </div>
    </header>
  );
}

export function MomentCanvas({
  meta,
  preferences,
  sourceBadges,
  notifications = [],
  sidebarTitle = "Tonight is calm, but not empty.",
  sidebarCopy = "COS.ai is holding the evening context and preparing the next resolver surface without taking action.",
  quickLinks = [],
  children,
}: MomentCanvasProps) {
  return (
    <main
      className={cn(
        "cos-shell min-h-screen overflow-x-hidden bg-[color:var(--cos-bg)] text-[color:var(--cos-text)]",
        `cos-accent-${preferences.accent}`,
        preferences.largeText && "cos-text-large",
        preferences.highContrast && "cos-contrast-high",
        preferences.relaxedDensity && "cos-density-relaxed",
        preferences.focusMode && "cos-focus-mode",
      )}
    >
      <div className="cos-wall-floor relative min-h-screen px-5 py-5 sm:px-8 lg:px-12 lg:py-8">
        <div className="pointer-events-none absolute inset-0 opacity-90">
          <div className="absolute left-[10%] top-[8%] h-72 w-72 rounded-full bg-[color:var(--cos-cobalt-glow)] blur-3xl" />
          <div className="absolute bottom-[4%] right-[8%] h-96 w-96 rounded-full bg-[color:var(--cos-amber-glow)] blur-3xl" />
          <div className="absolute left-[35%] top-[34%] h-80 w-80 rounded-full bg-[color:var(--cos-warm-glow)] blur-3xl" />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-[1500px] flex-col">
          <header className="flex flex-col gap-5 pb-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-14 w-14 items-center justify-center rounded-[1.5rem] border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] shadow-[0_0_34px_rgba(255,176,32,0.18)]">
                <Activity className="h-7 w-7 text-[color:var(--cos-amber)]" />
              </div>
              <div>
                <p className="text-4xl font-semibold leading-none sm:text-5xl">
                  {meta.brand}
                </p>
                <p className="mt-2 text-base font-medium text-[color:var(--cos-muted)] sm:text-lg">
                  {meta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <span className="rounded-full border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] px-4 py-2 font-[family-name:var(--font-code)] text-sm text-[color:var(--cos-muted)]">
                {meta.sourceCode}
              </span>
              <span className="rounded-full border border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-emerald-soft)] px-4 py-2 text-sm font-semibold text-[color:var(--cos-emerald)]">
                Demo mode
              </span>
              <span className="rounded-full border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] px-4 py-2 text-sm font-semibold text-[color:var(--cos-amber)]">
                Nothing irreversible without approval
              </span>
            </div>
          </header>

          <section className="grid flex-1 gap-6 lg:grid-cols-[0.74fr_1.26fr] xl:grid-cols-[0.66fr_1.34fr]">
            <aside className="flex min-h-[24rem] flex-col justify-between rounded-[2rem] border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-panel)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl">
              <div>
                <p className="font-[family-name:var(--font-code)] text-sm font-semibold uppercase text-[color:var(--cos-muted)]">
                  {meta.mode}
                </p>
                <h1 className="mt-4 font-[family-name:var(--font-body)] text-6xl font-light leading-none text-[color:var(--cos-amber)] sm:text-7xl">
                  {meta.time}
                </h1>
                <p className="mt-3 text-2xl font-medium text-[color:var(--cos-soft)]">
                  {meta.location}
                </p>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-[1.75rem] border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] p-5">
                  <p className="text-lg font-semibold text-[color:var(--cos-text)]">
                    {sidebarTitle}
                  </p>
                  <p className="mt-2 leading-7 text-[color:var(--cos-muted)]">
                    {sidebarCopy}
                  </p>
                  {quickLinks.length > 0 && (
                    <div className="mt-4 grid gap-2">
                      {quickLinks.map((link) => (
                        <Link
                          className="inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--cos-glass-border)] bg-black/25 px-3 py-2 text-center text-sm font-semibold text-[color:var(--cos-soft)] transition hover:border-[color:var(--cos-user-accent)] hover:text-[color:var(--cos-text)]"
                          href={link.href}
                          key={link.href}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <div className="rounded-[1.75rem] border border-[color:var(--cos-glass-border)] bg-black/25 p-4">
                  <p className="font-[family-name:var(--font-code)] text-xs font-semibold uppercase text-[color:var(--cos-muted)]">
                    Notification center
                  </p>
                  <div className="mt-3 space-y-2">
                    {notifications.slice(0, 4).map((notification) => {
                      const toneClass = toneClasses[notification.tone];
                      return (
                        <article
                          className="rounded-2xl bg-[color:var(--cos-glass-strong)] p-3"
                          key={notification.id}
                        >
                          <div className="flex items-start gap-2">
                            <span
                              className={cn(
                                "mt-1 h-2.5 w-2.5 shrink-0 rounded-full",
                                toneClass.node,
                              )}
                            />
                            <div className="min-w-0">
                              <p
                                className={cn(
                                  "text-sm font-semibold",
                                  toneClass.text,
                                )}
                              >
                                {notification.label}
                              </p>
                              <p className="cos-clamp-2 mt-0.5 text-xs leading-5 text-[color:var(--cos-muted)]">
                                {notification.detail}
                              </p>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {sourceBadges.slice(0, 3).map((source) => (
                    <SourceBadge compact key={source.source} source={source} />
                  ))}
                </div>
              </div>
            </aside>

            {children}
          </section>
        </div>
      </div>
    </main>
  );
}

export function AmbientWidgetGrid({
  children,
  focusMode,
}: AmbientWidgetGridProps) {
  return (
    <section
      className={cn(
        "cos-dashboard-grid grid content-start gap-5 lg:grid-cols-6 xl:grid-cols-8",
        focusMode && "cos-dashboard-grid-focus",
      )}
    >
      {children}
    </section>
  );
}

export function SignalTile({
  label,
  detail,
  icon,
  tone,
  priority,
  source,
  className,
}: SignalTileProps) {
  const Icon = iconMap[icon];
  const toneClass = toneClasses[tone];

  return (
    <article
      className={cn(
        "cos-widget-card cos-low-priority rounded-[1.75rem] border bg-[color:var(--cos-glass-strong)] p-4 transition duration-200 hover:scale-[0.99]",
        toneClass.border,
        priority <= 3 && "cos-priority-widget",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border",
            toneClass.border,
            toneClass.bg,
          )}
        >
          <Icon className={cn("h-5 w-5", toneClass.text)} />
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-6 text-[color:var(--cos-text)]">
            {label}
          </h3>
          <p className="mt-1 text-sm leading-5 text-[color:var(--cos-muted)]">
            {detail}
          </p>
          <div className="mt-3">
            <SourceBadge compact source={source} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function TimelineRail({ items }: TimelineRailProps) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Evening schedule"
        icon="calendar"
        title="Timeline"
        tone="amber"
      />
      <div className="relative mt-6 space-y-5 pl-7">
        <div className="absolute bottom-3 left-[0.56rem] top-3 w-px bg-[color:var(--cos-outline)]" />
        {items.map((item) => {
          const toneClass = toneClasses[item.tone];
          return (
            <article className="relative" key={item.id}>
              <div
                className={cn(
                  "absolute -left-7 top-1.5 h-4 w-4 rounded-full border-2 border-[color:var(--cos-bg)] shadow-[0_0_16px_rgba(255,176,32,0.22)]",
                  toneClass.node,
                )}
              />
              <p className="font-[family-name:var(--font-code)] text-xl font-semibold text-[color:var(--cos-amber)]">
                {item.time}
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-[color:var(--cos-text)]">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-[color:var(--cos-muted)]">
                {item.detail}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function HealthTrendTile({
  sleepDuration,
  restingHeartRateDeltaBpm,
  hrvTrend,
  recoveryLabel,
  recommendation,
  source,
}: HealthTrendTileProps) {
  return (
    <article className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-health-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Apple Health Import Mock"
        icon="activity"
        title="Recovery lower"
        tone="health"
      />
      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="rounded-3xl bg-[color:var(--cos-glass-strong)] p-4">
          <p className="text-sm text-[color:var(--cos-muted)]">Sleep</p>
          <p className="mt-2 text-2xl font-semibold">{sleepDuration}</p>
        </div>
        <div className="rounded-3xl bg-[color:var(--cos-glass-strong)] p-4">
          <p className="text-sm text-[color:var(--cos-muted)]">Resting HR</p>
          <p className="mt-2 text-2xl font-semibold text-[color:var(--cos-health)]">
            +{restingHeartRateDeltaBpm}
          </p>
        </div>
        <div className="rounded-3xl bg-[color:var(--cos-glass-strong)] p-4">
          <p className="text-sm text-[color:var(--cos-muted)]">HRV</p>
          <p className="mt-2 text-lg font-semibold text-[color:var(--cos-soft)]">
            {hrvTrend}
          </p>
        </div>
      </div>
      <p className="mt-4 rounded-3xl border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] p-4 leading-6 text-[color:var(--cos-soft)]">
        {recommendation} Current state: {recoveryLabel}.
      </p>
      <div className="mt-4">
        <SourceBadge source={source} />
      </div>
    </article>
  );
}

export function MacroWheel({
  caloriesRemaining,
  proteinRemainingGrams,
  proteinTargetGrams,
  proteinProgressPercent,
  dinnerPlanned,
  mealTimeBudgetMinutes,
  bestMeal,
  source,
}: MacroWheelProps) {
  const progress = Math.min(Math.max(proteinProgressPercent, 0), 100);

  return (
    <article className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-nutrition-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-2 xl:col-span-3">
      <WidgetTitle
        eyebrow="Yazio Macro Snapshot Mock"
        icon="utensils"
        title="Protein target behind"
        tone="nutrition"
      />
      <div className="mt-6 flex items-center gap-5">
        <div
          aria-label={`${progress}% of protein target complete`}
          className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full"
          role="img"
          style={{
            background: `conic-gradient(var(--cos-nutrition) 0 ${progress}%, rgba(255,255,255,0.1) ${progress}% 100%)`,
          }}
        >
          <div className="absolute inset-4 rounded-full bg-[color:var(--cos-bg)]" />
          <div className="relative text-center">
            <p className="text-4xl font-semibold">{progress}%</p>
            <p className="text-xs text-[color:var(--cos-muted)]">
              protein
            </p>
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-4xl font-semibold text-[color:var(--cos-nutrition)]">
            {proteinRemainingGrams}g
          </p>
          <p className="mt-1 text-sm leading-5 text-[color:var(--cos-muted)]">
            protein remaining of {proteinTargetGrams}g target.
          </p>
          <p className="mt-3 text-xl font-semibold">{caloriesRemaining} kcal</p>
          <p className="text-sm text-[color:var(--cos-muted)]">
            remaining · {mealTimeBudgetMinutes} min meal window
          </p>
        </div>
      </div>
      <div className="mt-4 rounded-3xl border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] p-4">
        <p className="text-sm font-semibold text-[color:var(--cos-muted)]">
          Dinner status
        </p>
        <p className="mt-1 text-xl font-semibold">
          {dinnerPlanned ? "Planned" : "Dinner not planned"}
        </p>
        {bestMeal ? (
          <p className="mt-1 text-sm leading-5 text-[color:var(--cos-muted)]">
            Best fit: {bestMeal.name}, {bestMeal.proteinGrams}g protein,{" "}
            {bestMeal.prepMinutes} min.
          </p>
        ) : null}
      </div>
      <div className="mt-4">
        <SourceBadge source={source} />
      </div>
    </article>
  );
}

export function ApprovalTray({ items, onAction }: ApprovalTrayProps) {
  return (
    <section className="cos-widget-card cos-action-required rounded-[2rem] border-2 border-[color:var(--cos-amber)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-4 xl:col-span-5">
      <WidgetTitle
        eyebrow="Approval tray"
        icon="shield"
        title={`${items.length} actions held`}
        tone="amber"
      />
      <div className="mt-5 grid gap-3 xl:grid-cols-3">
        {items.map((item) => {
          const toneClass = toneClasses[item.tone];
          return (
            <article
              className="rounded-[1.5rem] border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] p-3"
              key={item.id}
            >
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="min-w-0">
                  <p className={cn("text-sm font-semibold", toneClass.text)}>
                    {item.title}
                  </p>
                  <p className="cos-clamp-2 mt-1 text-sm leading-5 text-[color:var(--cos-muted)]">
                    {item.detail}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <RulePill>{item.rule}</RulePill>
                    <SourceBadge compact source={item.source} />
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  {item.actions.map((action) => (
                    <button
                      aria-label={`${action.label}: ${item.title}`}
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[color:var(--cos-amber)] px-4 py-2 text-sm font-semibold text-[color:var(--cos-on-amber)] transition hover:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                      disabled={action.disabled}
                      key={action.id}
                      onClick={() => onAction?.(action, item)}
                      type="button"
                    >
                      {action.label}
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function AuditTrailRibbon({ entries }: AuditTrailRibbonProps) {
  return (
    <section
      aria-label="Audit trail"
      className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-glass-border)] bg-black/35 p-4 backdrop-blur-2xl lg:col-span-4 xl:col-span-3"
    >
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="flex items-center gap-3 pr-4">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-[color:var(--cos-emerald)]" />
          <p className="text-base font-semibold text-[color:var(--cos-text)]">
            Audit trail
          </p>
        </div>
        <div className="flex flex-1 flex-wrap gap-2">
          {entries.map((entry) => {
            const toneClass = toneClasses[entry.tone];
            return (
              <span
                className={cn(
                  "inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-2 text-xs text-[color:var(--cos-muted)]",
                  toneClass.border,
                  toneClass.bg,
                )}
                key={entry.id}
                title={entry.detail}
              >
                <CircleDot className={cn("h-3.5 w-3.5", toneClass.text)} />
                <strong className="font-semibold text-[color:var(--cos-soft)]">
                  {entry.label}:
                </strong>
                <span className="truncate">{entry.detail}</span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PreferenceDock({
  preferences,
  onChange,
}: PreferenceDockProps) {
  const accentOptions: CosUiPreferences["accent"][] = [
    "cobalt",
    "amber",
    "emerald",
  ];

  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-2 xl:col-span-3">
      <WidgetTitle
        eyebrow="Physical context"
        icon="sparkles"
        title="Preferences"
        tone="cobalt"
      />
      <div className="mt-5 space-y-4">
        <div>
          <p className="mb-2 text-sm font-semibold text-[color:var(--cos-muted)]">
            Favorite color
          </p>
          <div className="flex gap-2">
            {accentOptions.map((accent) => (
              <button
                aria-label={`Use ${accent} accent`}
                aria-pressed={preferences.accent === accent}
                className={cn(
                  "h-11 flex-1 rounded-full border border-[color:var(--cos-glass-border)] text-sm font-semibold capitalize transition hover:scale-[0.98]",
                  preferences.accent === accent
                    ? "bg-[color:var(--cos-user-accent)] text-[color:var(--cos-on-accent)]"
                    : "bg-[color:var(--cos-glass-strong)] text-[color:var(--cos-muted)]",
                )}
                key={accent}
                onClick={() => onChange({ ...preferences, accent })}
                type="button"
              >
                {accent}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-2 xl:grid-cols-2">
          <PreferenceToggle
            active={preferences.largeText}
            label="Large text"
            onClick={() =>
              onChange({ ...preferences, largeText: !preferences.largeText })
            }
          />
          <PreferenceToggle
            active={preferences.highContrast}
            label="High contrast"
            onClick={() =>
              onChange({
                ...preferences,
                highContrast: !preferences.highContrast,
              })
            }
          />
          <PreferenceToggle
            active={preferences.relaxedDensity}
            label="Relaxed density"
            onClick={() =>
              onChange({
                ...preferences,
                relaxedDensity: !preferences.relaxedDensity,
              })
            }
          />
          <PreferenceToggle
            active={preferences.focusMode}
            label="Focus mode"
            onClick={() =>
              onChange({ ...preferences, focusMode: !preferences.focusMode })
            }
          />
        </div>
      </div>
    </section>
  );
}

function PreferenceToggle({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-pressed={active}
      className={cn(
        "flex min-h-12 items-center justify-between rounded-full border px-4 py-2 text-sm font-semibold transition hover:scale-[0.99]",
        active
          ? "border-[color:var(--cos-cobalt-border)] bg-[color:var(--cos-cobalt-soft)] text-[color:var(--cos-cobalt)]"
          : "border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] text-[color:var(--cos-muted)]",
      )}
      onClick={onClick}
      type="button"
    >
      <span>{label}</span>
      <span className="rounded-full bg-black/25 px-2 py-1 text-xs">
        {active ? "On" : "Off"}
      </span>
    </button>
  );
}
