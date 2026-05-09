"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Newspaper,
  Pill,
  ShieldCheck,
  ShoppingBasket,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  GeorgeDataModel,
  MartaDataModel,
  PersonaCardModel,
  PersonaWidget,
  PersonaWidgetPlan,
} from "@/lib/cos";
import { cn } from "@/lib/utils";
import { RulePill, SourceBadge, WidgetTitle } from "./core-widgets";

const chartColors = ["#38bdf8", "#26d07c", "#c084fc"];

function productTitle(title: string | undefined, fallback: string) {
  return (title ?? fallback)
    .replace(/\b(Card|Prompt|Panel|Shelf)\b/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function PersonaLaunchCard({
  persona,
  compact = false,
}: {
  persona: PersonaCardModel;
  compact?: boolean;
}) {
  return (
    <article
      className={cn(
        "cos-widget-card rounded-[2rem] border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-panel)] backdrop-blur-2xl",
        compact ? "p-4" : "p-5",
      )}
    >
      <WidgetTitle
        eyebrow={persona.role}
        icon={persona.id === "george" ? "wallet" : persona.id === "marta" ? "sparkles" : "activity"}
        title={persona.name}
        tone={persona.tone}
      />
      <p
        className={cn(
          "mt-3 text-sm leading-6 text-[color:var(--cos-muted)]",
          compact ? "cos-clamp-2" : "min-h-16",
        )}
      >
        {persona.summary}
      </p>
      <div className={cn("flex flex-wrap gap-2", compact ? "mt-3" : "mt-4")}>
        {persona.highlights.slice(0, compact ? 2 : 3).map((highlight) => (
          <RulePill key={highlight}>{highlight}</RulePill>
        ))}
      </div>
      {!compact && (
        <div className="mt-5 flex flex-wrap gap-2">
          {persona.sources.slice(0, 3).map((source) => (
            <SourceBadge compact key={source.source} source={source} />
          ))}
        </div>
      )}
      <Link
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--cos-user-accent)] px-5 py-2 font-semibold text-[color:var(--cos-on-accent)] transition hover:scale-[0.99]",
          compact ? "mt-4 min-h-11" : "mt-6 min-h-12",
        )}
        href={persona.route}
      >
        {persona.cta}
        <ArrowRight className="h-5 w-5" />
      </Link>
    </article>
  );
}

export function PlanTrace({
  plan,
  source,
}: {
  plan: PersonaWidgetPlan;
  source: "gemini" | "fallback";
}) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-cobalt-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="font-[family-name:var(--font-code)] text-sm font-semibold uppercase text-[color:var(--cos-cobalt)]">
            Personalized layout
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[color:var(--cos-text)]">
            {plan.summary}
          </h2>
          <p className="mt-2 text-sm text-[color:var(--cos-muted)]">
            {source === "fallback" ? "Using saved layout" : "Updated just now"}
          </p>
        </div>
        <div className="grid max-w-2xl gap-2 sm:grid-cols-2">
          {plan.widgets.map((widget) => (
            <span
              className="rounded-2xl border border-[color:var(--cos-glass-border)] bg-black/25 px-3 py-2 text-xs font-semibold text-[color:var(--cos-muted)]"
              key={widget.component}
              title={widget.reason}
            >
              {widget.priority}. {widget.component}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MarketPulseCard({
  data,
  widget,
}: {
  data: GeorgeDataModel;
  widget?: PersonaWidget;
}) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-finance-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Markets"
        icon="wallet"
        title={productTitle(widget?.title, "Market pulse")}
        tone="finance"
      />
      <p className="mt-4 text-lg leading-7 text-[color:var(--cos-soft)]">
        {widget?.copy ?? data.market.headline}
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {data.market.indices.map((index) => (
          <div
            className="rounded-3xl border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] p-4"
            key={index.label}
          >
            <p className="text-sm text-[color:var(--cos-muted)]">{index.label}</p>
            <p className="mt-2 text-2xl font-semibold text-[color:var(--cos-emerald)]">
              {index.value}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <SourceBadge source={data.market.source} />
      </div>
    </section>
  );
}

export function WorldNewsBrief({
  data,
  widget,
}: {
  data: GeorgeDataModel;
  widget?: PersonaWidget;
}) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="World news"
        icon="alert"
        title={productTitle(widget?.title, "World news")}
        tone="amber"
      />
      <div className="mt-5 grid gap-3">
        {data.news.items.map((item) => (
          <article
            className="rounded-3xl bg-[color:var(--cos-glass-strong)] p-4"
            key={item.id}
          >
            <div className="flex items-start gap-3">
              <Newspaper className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--cos-amber)]" />
              <div>
                <p className="text-xs font-semibold uppercase text-[color:var(--cos-muted)]">
                  {item.region}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[color:var(--cos-text)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-5 text-[color:var(--cos-muted)]">
                  {item.impact}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4">
        <SourceBadge source={data.news.source} />
      </div>
    </section>
  );
}

export function PortfolioRiskCard({
  data,
  widget,
}: {
  data: GeorgeDataModel;
  widget?: PersonaWidget;
}) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Portfolio"
        icon="wallet"
        title={productTitle(widget?.title, "Portfolio risk")}
        tone="emerald"
      />
      <div className="mt-5 rounded-3xl border border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-emerald-soft)] p-5">
        <p className="text-sm text-[color:var(--cos-muted)]">Portfolio value</p>
        <p className="mt-1 text-4xl font-semibold text-[color:var(--cos-emerald)]">
          {data.portfolio.valueLabel}
        </p>
        <p className="mt-2 text-lg text-[color:var(--cos-soft)]">
          Today {data.portfolio.dayChangeLabel} · {data.portfolio.riskLabel}
        </p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <RulePill>{data.portfolio.riskLabel}</RulePill>
        <RulePill>{data.portfolio.dayChangeLabel} today</RulePill>
      </div>
    </section>
  );
}

export function FinanceInboxCard({
  data,
  widget,
}: {
  data: GeorgeDataModel;
  widget?: PersonaWidget;
}) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-inbox-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Inbox"
        icon="mail"
        title={productTitle(widget?.title, "Finance inbox")}
        tone="inbox"
      />
      <div className="mt-5 grid gap-3">
        {data.inbox.items.map((item) => (
          <article
            className="rounded-3xl border border-[color:var(--cos-inbox-border)] bg-[color:var(--cos-inbox-soft)] p-4"
            key={item.id}
          >
            <p className="text-sm font-semibold text-[color:var(--cos-inbox)]">
              {item.sender}
            </p>
            <h3 className="mt-1 text-lg font-semibold">{item.subject}</h3>
            <p className="mt-2 text-sm leading-5 text-[color:var(--cos-muted)]">
              {item.action}
            </p>
          </article>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <SourceBadge compact source={data.inbox.source} />
      </div>
    </section>
  );
}

export function StockOverviewPrompt({
  onOpen,
  widget,
}: {
  onOpen: () => void;
  widget?: PersonaWidget;
}) {
  return (
    <section className="cos-widget-card cos-action-required rounded-[2rem] border-2 border-[color:var(--cos-amber)] bg-[color:var(--cos-panel)] p-6 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
      <div className="grid gap-5 xl:grid-cols-[1fr_0.55fr] xl:items-center">
        <div>
          <WidgetTitle
            eyebrow="Stocks"
            icon="sparkles"
            title={productTitle(widget?.title, "Open top 3 stocks overview?")}
            tone="amber"
          />
          <p className="mt-4 text-lg leading-8 text-[color:var(--cos-muted)]">
            Open a deeper chart view for ASML, NVDA, and ADYEN.
          </p>
        </div>
        <button
          className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[color:var(--cos-amber)] px-5 py-3 text-base font-semibold text-[color:var(--cos-on-amber)] transition hover:scale-[0.99]"
          onClick={onOpen}
          type="button"
        >
          Yes, open overview
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}

export function TopStockChartPanel({
  data,
  widget,
}: {
  data: GeorgeDataModel;
  widget?: PersonaWidget;
}) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-finance-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
      <WidgetTitle
        eyebrow="Top 3 last week"
        icon="wallet"
        title={productTitle(widget?.title, "Top performers")}
        tone="finance"
      />
      <p className="mt-3 text-sm leading-6 text-[color:var(--cos-muted)]">
        {widget?.copy ??
          "Fake weekly index values normalized to 100 for ASML, NVDA, and ADYEN."}
      </p>
      <div className="mt-5 h-80 rounded-[1.75rem] border border-[color:var(--cos-glass-border)] bg-black/25 p-4">
        <ResponsiveContainer height="100%" width="100%">
          <LineChart data={data.market.weeklySeries}>
            <CartesianGrid stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
            <XAxis dataKey="day" stroke="#d7c4ad" />
            <YAxis domain={[98, 109]} stroke="#d7c4ad" />
            <Tooltip
              contentStyle={{
                background: "#151311",
                border: "1px solid rgba(255,255,255,0.16)",
                borderRadius: "16px",
                color: "#f8fafc",
              }}
            />
            <Line dataKey="ASML" stroke={chartColors[0]} strokeWidth={3} />
            <Line dataKey="NVDA" stroke={chartColors[1]} strokeWidth={3} />
            <Line dataKey="ADYEN" stroke={chartColors[2]} strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export function WeeklyPerformanceBars({ data }: { data: GeorgeDataModel }) {
  const barData = data.market.stocks.map((stock) => ({
    symbol: stock.symbol,
    change: stock.weeklyChangePercent,
  }));

  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Performance ranking"
        icon="wallet"
        title="Weekly gainers"
        tone="emerald"
      />
      <div className="mt-5 h-72">
        <ResponsiveContainer height="100%" width="100%">
          <BarChart data={barData}>
            <CartesianGrid stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
            <XAxis dataKey="symbol" stroke="#d7c4ad" />
            <YAxis stroke="#d7c4ad" />
            <Tooltip
              contentStyle={{
                background: "#151311",
                border: "1px solid rgba(255,255,255,0.16)",
                borderRadius: "16px",
                color: "#f8fafc",
              }}
            />
            <Bar dataKey="change" radius={[8, 8, 0, 0]}>
              {barData.map((_, index) => (
                <Cell fill={chartColors[index % chartColors.length]} key={index} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export function StockInsightTiles({ data }: { data: GeorgeDataModel }) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Generated stock reasoning"
        icon="sparkles"
        title="Why these moved"
        tone="cobalt"
      />
      <div className="mt-5 grid gap-3">
        {data.market.stocks.map((stock) => (
          <article
            className="rounded-3xl bg-[color:var(--cos-glass-strong)] p-4"
            key={stock.symbol}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-2xl font-semibold text-[color:var(--cos-text)]">
                {stock.symbol}
              </p>
              <p className="rounded-full bg-[color:var(--cos-emerald-soft)] px-3 py-1 text-sm font-semibold text-[color:var(--cos-emerald)]">
                +{stock.weeklyChangePercent}%
              </p>
            </div>
            <p className="mt-2 text-sm leading-5 text-[color:var(--cos-muted)]">
              {stock.reason}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function PortfolioExposureCard({ data }: { data: GeorgeDataModel }) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-finance-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Portfolio exposure"
        icon="wallet"
        title="Risk map"
        tone="finance"
      />
      <div className="mt-5 space-y-3">
        {data.portfolio.exposure.map((item) => (
          <div key={item.sector}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="font-semibold text-[color:var(--cos-soft)]">
                {item.sector}
              </span>
              <span className="text-[color:var(--cos-muted)]">{item.percent}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-[color:var(--cos-glass-strong)]">
              <div
                className={cn(
                  "h-full rounded-full",
                  item.tone === "finance"
                    ? "bg-[color:var(--cos-finance)]"
                    : item.tone === "emerald"
                      ? "bg-[color:var(--cos-emerald)]"
                      : "bg-[color:var(--cos-inbox)]",
                )}
                style={{ width: `${item.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <SourceBadge source={data.portfolio.source} />
      </div>
    </section>
  );
}

export function FinanceActionGuardrails({ data }: { data: GeorgeDataModel }) {
  return (
    <section className="cos-widget-card cos-action-required rounded-[2rem] border-2 border-[color:var(--cos-amber)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
      <WidgetTitle
        eyebrow="Next moves"
        icon="shield"
        title="Suggested next steps"
        tone="amber"
      />
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {[
          "Prepare advisor reply about ASML concentration.",
          "Watch NVDA pullback near EUR 1,060.",
          "Queue weekend review for tax dividend note.",
        ].map((action) => (
          <div
            className="rounded-3xl border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] p-4"
            key={action}
          >
            <ShieldCheck className="h-5 w-5 text-[color:var(--cos-amber)]" />
            <p className="mt-3 text-sm leading-5 text-[color:var(--cos-soft)]">
              {action}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function LargeReminderRail({ data }: { data: MartaDataModel }) {
  return (
    <section className="cos-widget-card cos-action-required rounded-[2rem] border-2 border-[color:var(--cos-amber)] bg-[color:var(--cos-panel)] p-6 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
      <WidgetTitle
        eyebrow="Today"
        icon="calendar"
        title="Today for Marta"
        tone="amber"
      />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {data.reminders.items.map((item) => (
          <article
            className="rounded-[1.75rem] border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-amber-soft)] p-5"
            key={item.id}
          >
            <p className="text-4xl font-semibold text-[color:var(--cos-amber)]">
              {item.time}
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-[color:var(--cos-text)]">
              {item.title}
            </h3>
            <p className="mt-2 text-lg leading-7 text-[color:var(--cos-soft)]">
              {item.detail}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function MedicationChecklist({ data }: { data: MartaDataModel }) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-health-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Medication"
        icon="activity"
        title="Medication"
        tone="health"
      />
      <div className="mt-5 grid gap-3">
        {data.medication.items.map((item) => (
          <article
            className="flex items-start gap-3 rounded-3xl bg-[color:var(--cos-glass-strong)] p-4"
            key={item.id}
          >
            {item.status === "done" ? (
              <CheckCircle2 className="mt-1 h-6 w-6 text-[color:var(--cos-emerald)]" />
            ) : (
              <Pill className="mt-1 h-6 w-6 text-[color:var(--cos-health)]" />
            )}
            <div>
              <p className="text-xl font-semibold text-[color:var(--cos-text)]">
                {item.label}
              </p>
              <p className="mt-1 text-sm uppercase text-[color:var(--cos-muted)]">
                {item.status === "done" ? "Done" : "Due now"}
              </p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4">
        <SourceBadge source={data.medication.source} />
      </div>
    </section>
  );
}

export function FamilyMessageCard({ data }: { data: MartaDataModel }) {
  const message = data.family.messages[0];

  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-inbox-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Family"
        icon="mail"
        title="Family message"
        tone="inbox"
      />
      <div className="mt-5 rounded-3xl border border-[color:var(--cos-inbox-border)] bg-[color:var(--cos-inbox-soft)] p-5">
        <p className="text-xl font-semibold text-[color:var(--cos-inbox)]">
          {message.sender}
        </p>
        <p className="mt-3 text-lg leading-7 text-[color:var(--cos-soft)]">
          {message.message}
        </p>
        <p className="mt-3 text-sm leading-6 text-[color:var(--cos-muted)]">
          Suggested: {message.action}
        </p>
      </div>
    </section>
  );
}

export function AppointmentCard({ data }: { data: MartaDataModel }) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-cobalt-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Schedule"
        icon="calendar"
        title="Appointment"
        tone="cobalt"
      />
      <p className="mt-5 text-2xl font-semibold text-[color:var(--cos-text)]">
        Physio appointment at 11:30
      </p>
      <p className="mt-3 text-lg leading-7 text-[color:var(--cos-muted)]">
        Taxi pickup should be ready by 11:05.
      </p>
    </section>
  );
}

export function GroceryActionCard({ data }: { data: MartaDataModel }) {
  return (
    <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-3 xl:col-span-4">
      <WidgetTitle
        eyebrow="Groceries"
        icon="utensils"
        title="Groceries"
        tone="emerald"
      />
      <div className="mt-5 flex flex-wrap gap-2">
        {data.groceries.items.map((item) => (
          <span
            className="rounded-full border border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-emerald-soft)] px-4 py-2 text-lg font-semibold text-[color:var(--cos-emerald)]"
            key={item}
          >
            {item}
          </span>
        ))}
      </div>
      <button
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[color:var(--cos-emerald)] px-5 py-2 font-semibold text-[#03170d]"
        type="button"
      >
        <ShoppingBasket className="h-5 w-5" />
        Queue grocery reminder
      </button>
    </section>
  );
}

export function GeneratedBadge({
  model,
  source,
}: {
  model: string;
  source: "gemini" | "fallback";
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--cos-emerald-border)] bg-[color:var(--cos-emerald-soft)] px-4 py-2 text-sm font-semibold text-[color:var(--cos-emerald)]">
      <TrendingUp className="h-4 w-4" />
      {source === "gemini" ? "Personalized" : "Saved layout"}
      <span className="text-[color:var(--cos-soft)]">{model}</span>
    </div>
  );
}
