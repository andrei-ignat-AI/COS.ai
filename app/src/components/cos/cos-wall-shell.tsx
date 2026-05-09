import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Calendar,
  Car,
  Clock,
  Dumbbell,
  Mail,
  Radio,
  ShieldCheck,
  Utensils,
} from "lucide-react";

type TonightSignal = {
  label: string;
  detail: string;
  source: string;
  tone: "cobalt" | "amber" | "emerald";
  Icon: LucideIcon;
};

const tonightSignals: TonightSignal[] = [
  {
    label: "PSV kickoff at 20:00",
    detail: "Match context is pinned to the evening plan.",
    source: "PSV FanFeed Mock",
    tone: "cobalt",
    Icon: Calendar,
  },
  {
    label: "Workout routine pending",
    detail: "Strength block still needs a recovery-aware slot.",
    source: "COS Calendar Mock",
    tone: "amber",
    Icon: Dumbbell,
  },
  {
    label: "Protein target behind",
    detail: "58g remaining before the day closes.",
    source: "Yazio Macro Snapshot Mock",
    tone: "amber",
    Icon: Utensils,
  },
  {
    label: "Car invoice due tomorrow",
    detail: "EUR 312.40 sits inside the expected range.",
    source: "AutoCare Ledger Mock",
    tone: "emerald",
    Icon: Car,
  },
  {
    label: "Landlord email waiting",
    detail: "Reply can be drafted, but not sent without approval.",
    source: "Inbox Provider Mock",
    tone: "cobalt",
    Icon: Mail,
  },
];

const sourceBadges = [
  "COS Calendar Mock",
  "Apple Health Import Mock",
  "Yazio Macro Snapshot Mock",
  "PSV FanFeed Mock",
  "AutoCare Ledger Mock",
  "Inbox Provider Mock",
];

const toneClasses: Record<TonightSignal["tone"], string> = {
  cobalt:
    "border-[color:var(--cos-cobalt-border)] bg-[color:var(--cos-cobalt-soft)] text-[color:var(--cos-cobalt)]",
  amber:
    "border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] text-[color:var(--cos-amber)]",
  emerald:
    "border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-emerald-soft)] text-[color:var(--cos-emerald)]",
};

export function CosWallShell() {
  return (
    <main className="cos-shell min-h-screen overflow-hidden bg-[color:var(--cos-bg)] text-[color:var(--cos-text)]">
      <div className="relative min-h-screen px-4 py-3 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 opacity-80">
          <div className="absolute left-[8%] top-[7%] h-64 w-64 rounded-full bg-[color:var(--cos-cobalt-glow)] blur-3xl" />
          <div className="absolute bottom-[10%] right-[8%] h-72 w-72 rounded-full bg-[color:var(--cos-amber-glow)] blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--cos-cobalt)] to-transparent opacity-70" />
        </div>

        <section className="relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-7xl flex-col rounded-[2rem] border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass)] shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
          <header className="flex flex-col gap-4 border-b border-[color:var(--cos-glass-border)] px-5 py-3 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[color:var(--cos-cobalt-border)] bg-[color:var(--cos-cobalt-soft)] shadow-[0_0_36px_rgba(56,119,255,0.28)]">
                <Activity className="h-6 w-6 text-[color:var(--cos-cobalt)]" />
              </div>
              <div>
                <p className="text-4xl font-semibold tracking-normal sm:text-5xl lg:text-[3.25rem]">
                  COS.ai
                </p>
                <p className="mt-1 text-base font-medium text-[color:var(--cos-muted)] sm:text-lg">
                  Chief Operating System
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-[color:var(--cos-muted)]">
              <span className="rounded-full border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] px-4 py-2">
                Eindhoven · 17:42
              </span>
              <span className="rounded-full border border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-emerald-soft)] px-4 py-2 text-[color:var(--cos-emerald)]">
                Demo mode
              </span>
            </div>
          </header>

          <div className="grid flex-1 gap-5 p-5 sm:p-6 lg:grid-cols-[1.08fr_0.92fr] lg:p-6">
            <section className="flex flex-col justify-between rounded-[1.5rem] border border-[color:var(--cos-glass-border)] bg-[linear-gradient(145deg,rgba(255,255,255,0.12),rgba(255,255,255,0.035))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] sm:p-6 lg:p-7">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[color:var(--cos-cobalt-border)] bg-[color:var(--cos-cobalt-soft)] px-4 py-2 text-sm font-semibold text-[color:var(--cos-cobalt)]">
                  <Radio className="h-4 w-4" />
                  Evening Mission Control
                </div>
                <p className="text-xl font-semibold text-[color:var(--cos-muted)]">
                  Good evening, Ignat.
                </p>
                <h1 className="mt-3 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-normal text-[color:var(--cos-text)] sm:text-6xl lg:text-[3.75rem]">
                  The invisible work between tonight&apos;s apps is now visible.
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-7 text-[color:var(--cos-muted)]">
                  COS.ai is watching the evening plan, surfacing conflicts, and
                  keeping every consequential action behind approval.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] p-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--cos-muted)]">
                    Load
                  </p>
                  <p className="mt-2 text-4xl font-semibold">5</p>
                  <p className="mt-1 text-sm text-[color:var(--cos-muted)]">
                    active signals
                  </p>
                </div>
                <div className="rounded-2xl border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] p-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--cos-amber)]">
                    Next
                  </p>
                  <p className="mt-2 text-4xl font-semibold">20:00</p>
                  <p className="mt-1 text-sm text-[color:var(--cos-muted)]">
                    PSV kickoff
                  </p>
                </div>
                <div className="rounded-2xl border border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-emerald-soft)] p-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--cos-emerald)]">
                    Control
                  </p>
                  <p className="mt-2 text-4xl font-semibold">0</p>
                  <p className="mt-1 text-sm text-[color:var(--cos-muted)]">
                    actions taken
                  </p>
                </div>
              </div>
            </section>

            <aside className="rounded-[1.5rem] border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-panel)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--cos-muted)]">
                    Tonight
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                    Operating surface
                  </h2>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)]">
                  <Clock className="h-6 w-6 text-[color:var(--cos-amber)]" />
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {tonightSignals.map(({ label, detail, source, tone, Icon }) => (
                  <article
                    className="group rounded-2xl border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] p-3 transition duration-300 hover:border-[color:var(--cos-cobalt-border)]"
                    key={label}
                  >
                    <div className="flex gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${toneClasses[tone]}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold leading-6 text-[color:var(--cos-text)]">
                          {label}
                        </h3>
                        <p className="mt-0.5 text-sm leading-5 text-[color:var(--cos-muted)]">
                          {detail}
                        </p>
                        <p className="mt-2 inline-flex max-w-full rounded-full border border-[color:var(--cos-glass-border)] bg-black/20 px-3 py-1 text-xs font-semibold text-[color:var(--cos-muted)]">
                          {source}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </aside>
          </div>

          <footer className="grid gap-3 border-t border-[color:var(--cos-glass-border)] px-5 py-3 sm:px-7 lg:grid-cols-[auto_1fr] lg:items-center">
            <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-emerald-soft)] px-4 py-3 text-sm font-semibold text-[color:var(--cos-emerald)]">
              <ShieldCheck className="h-5 w-5" />
              Nothing irreversible without approval
            </div>
            <div className="flex flex-wrap gap-2">
              {sourceBadges.map((source) => (
                <span
                  className="rounded-full border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] px-3 py-1.5 text-xs font-semibold text-[color:var(--cos-muted)]"
                  key={source}
                >
                  {source}
                </span>
              ))}
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
}
