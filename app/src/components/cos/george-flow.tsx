"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Loader2, RefreshCw } from "lucide-react";
import {
  completePersonaWidgetPlan,
  getDefaultPersonaWidgetPlan,
  getGeorgeDataModel,
  getPersonaNotifications,
  type CosNotificationEvent,
  type PersonaPlanApiResponse,
  type PersonaStage,
  type PersonaWidget,
  type PersonaWidgetPlan,
} from "@/lib/cos";
import { AmbientWidgetGrid, MomentCanvas } from "./core-widgets";
import {
  FinanceActionGuardrails,
  FinanceInboxCard,
  MarketPulseCard,
  PortfolioExposureCard,
  PortfolioRiskCard,
  StockInsightTiles,
  StockOverviewPrompt,
  TopStockChartPanel,
  WeeklyPerformanceBars,
  WorldNewsBrief,
} from "./persona-widgets";

function event(
  label: string,
  detail: string,
  tone: CosNotificationEvent["tone"] = "finance",
): CosNotificationEvent {
  return {
    id: `${Date.now()}-${label.toLowerCase().replaceAll(" ", "-")}`,
    label,
    detail,
    tone,
  };
}

export function GeorgeFlow() {
  const data = useMemo(() => getGeorgeDataModel(), []);
  const [stage, setStage] = useState<PersonaStage>("briefing");
  const [plan, setPlan] = useState<PersonaWidgetPlan>(
    getDefaultPersonaWidgetPlan("george", "briefing"),
  );
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<CosNotificationEvent[]>(
    getPersonaNotifications("george"),
  );

  async function generate(nextStage: PersonaStage) {
    setLoading(true);
    setNotifications((current) => [
      event(
        nextStage === "stockOverview" ? "Opening stock overview" : "Preparing market view",
        nextStage === "stockOverview"
          ? "Building a chart view around George's top three movers."
          : "Loading George's markets, news, portfolio, and inbox.",
        "finance",
      ),
      ...current,
    ]);

    try {
      const response = await fetch("/api/cos/widget-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ personaId: "george", stage: nextStage }),
      });
      const payload = (await response.json()) as PersonaPlanApiResponse;
      setPlan(completePersonaWidgetPlan(payload.plan, "george", nextStage));
      setStage(nextStage);
      setNotifications((current) => [
        event(
          nextStage === "stockOverview" ? "Stock overview ready" : "Market view ready",
          payload.plan.summary,
          payload.source === "gemini" ? "emerald" : "amber",
        ),
        ...current,
      ]);
    } catch (error) {
      const fallback = getDefaultPersonaWidgetPlan(
        "george",
        nextStage,
        error instanceof Error ? error.message : "Client fallback.",
      );
      setPlan(fallback);
      setStage(nextStage);
      setNotifications((current) => [
        event("Saved market view ready", fallback.summary, "amber"),
        ...current,
      ]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void generate("briefing");
    // Run once on mount; regenerate buttons handle further model calls.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <MomentCanvas
      meta={{
        ...data.meta,
        mode: stage === "stockOverview" ? "George Stock Overview" : data.meta.mode,
      }}
      notifications={notifications}
      preferences={data.preferences}
      sidebarCopy="Market movers, world news, portfolio exposure, and finance messages are gathered here."
      sidebarTitle="Market center"
      sourceBadges={[
        data.market.source,
        data.portfolio.source,
        data.news.source,
        data.inbox.source,
      ]}
    >
      <AmbientWidgetGrid focusMode={false}>
        <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-finance-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h1 className="text-4xl font-semibold text-[color:var(--cos-text)]">
                George’s market command center
              </h1>
              <p className="mt-3 max-w-3xl text-lg leading-8 text-[color:var(--cos-muted)]">
                Market pulse, world news, portfolio risk, finance inbox, and
                stock charts in one focused morning view.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[color:var(--cos-glass-border)] bg-[color:var(--cos-glass-strong)] px-5 py-2 font-semibold text-[color:var(--cos-soft)]"
                href="/"
              >
                <ArrowLeft className="h-5 w-5" />
                Personas
              </Link>
              <button
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[color:var(--cos-finance)] px-5 py-2 font-semibold text-[#04131a] disabled:cursor-wait disabled:opacity-70"
                disabled={loading}
                onClick={() => void generate(stage)}
                type="button"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <RefreshCw className="h-5 w-5" />
                )}
                Refresh overview
              </button>
            </div>
          </div>
        </section>

        {loading ? (
          <LoadingSurface />
        ) : (
          <>
            {orderedGeorgeWidgets(plan.widgets, stage).map((widget) => (
              <GeorgeWidget
                data={data}
                key={widget.component}
                onOpenOverview={() => void generate("stockOverview")}
                widget={widget}
              />
            ))}
          </>
        )}
      </AmbientWidgetGrid>
    </MomentCanvas>
  );
}

function orderedGeorgeWidgets(
  widgets: PersonaWidget[],
  stage: PersonaStage,
): PersonaWidget[] {
  if (stage !== "briefing") return widgets;

  const prompt = widgets.find(
    (widget) => widget.component === "StockOverviewPrompt",
  );
  if (!prompt) return widgets;

  return [
    prompt,
    ...widgets.filter((widget) => widget.component !== "StockOverviewPrompt"),
  ];
}

function LoadingSurface() {
  return (
    <section className="cos-widget-card cos-action-required rounded-[2rem] border-2 border-[color:var(--cos-finance)] bg-[color:var(--cos-panel)] p-8 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
      <Loader2 className="h-8 w-8 animate-spin text-[color:var(--cos-finance)]" />
      <h2 className="mt-4 text-3xl font-semibold text-[color:var(--cos-text)]">
        Preparing George’s market view.
      </h2>
      <p className="mt-3 text-lg text-[color:var(--cos-muted)]">
        Pulling together the market pulse, news, portfolio, and inbox.
      </p>
    </section>
  );
}

function GeorgeWidget({
  data,
  onOpenOverview,
  widget,
}: {
  data: ReturnType<typeof getGeorgeDataModel>;
  onOpenOverview: () => void;
  widget: PersonaWidget;
}) {
  switch (widget.component) {
    case "MarketPulseCard":
      return <MarketPulseCard data={data} widget={widget} />;
    case "WorldNewsBrief":
      return <WorldNewsBrief data={data} widget={widget} />;
    case "PortfolioRiskCard":
      return <PortfolioRiskCard data={data} widget={widget} />;
    case "FinanceInboxCard":
      return <FinanceInboxCard data={data} widget={widget} />;
    case "StockOverviewPrompt":
      return <StockOverviewPrompt onOpen={onOpenOverview} widget={widget} />;
    case "TopStockChartPanel":
      return <TopStockChartPanel data={data} widget={widget} />;
    case "WeeklyPerformanceBars":
      return <WeeklyPerformanceBars data={data} />;
    case "StockInsightTiles":
      return <StockInsightTiles data={data} />;
    case "PortfolioExposureCard":
      return <PortfolioExposureCard data={data} />;
    case "FinanceActionGuardrails":
      return <FinanceActionGuardrails data={data} />;
    default:
      return null;
  }
}
