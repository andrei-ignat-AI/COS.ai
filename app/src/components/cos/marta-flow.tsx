"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Loader2, RefreshCw } from "lucide-react";
import {
  completePersonaWidgetPlan,
  getDefaultPersonaWidgetPlan,
  getMartaDataModel,
  getPersonaNotifications,
  type CosNotificationEvent,
  type PersonaPlanApiResponse,
  type PersonaWidget,
  type PersonaWidgetPlan,
} from "@/lib/cos";
import { AmbientWidgetGrid, MomentCanvas } from "./core-widgets";
import {
  AppointmentCard,
  FamilyMessageCard,
  GeneratedBadge,
  GroceryActionCard,
  LargeReminderRail,
  MedicationChecklist,
  PlanTrace,
} from "./persona-widgets";

function event(
  label: string,
  detail: string,
  tone: CosNotificationEvent["tone"] = "inbox",
): CosNotificationEvent {
  return {
    id: `${Date.now()}-${label.toLowerCase().replaceAll(" ", "-")}`,
    label,
    detail,
    tone,
  };
}

export function MartaFlow() {
  const data = useMemo(() => getMartaDataModel(), []);
  const [plan, setPlan] = useState<PersonaWidgetPlan>(
    getDefaultPersonaWidgetPlan("marta", "care"),
  );
  const [source, setSource] = useState<"gemini" | "fallback">("fallback");
  const [model, setModel] = useState("gemini-2.5-flash-lite");
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<CosNotificationEvent[]>(
    getPersonaNotifications("marta"),
  );

  async function generate() {
    setLoading(true);
    setNotifications((current) => [
      event(
        "Care planner requested",
        "Gemini is generating a large-text household care surface.",
        "inbox",
      ),
      ...current,
    ]);

    try {
      const response = await fetch("/api/cos/widget-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ personaId: "marta", stage: "care" }),
      });
      const payload = (await response.json()) as PersonaPlanApiResponse;
      setPlan(completePersonaWidgetPlan(payload.plan, "marta", "care"));
      setSource(payload.source);
      setModel(payload.model);
      setNotifications((current) => [
        event(
          payload.source === "gemini" ? "Gemini care UI ready" : "Fallback care UI ready",
          payload.reason ?? payload.plan.auditNote,
          payload.source === "gemini" ? "emerald" : "amber",
        ),
        ...current,
      ]);
    } catch (error) {
      const fallback = getDefaultPersonaWidgetPlan(
        "marta",
        "care",
        error instanceof Error ? error.message : "Client fallback.",
      );
      setPlan(fallback);
      setSource("fallback");
      setNotifications((current) => [
        event("Fallback care UI ready", fallback.auditNote, "amber"),
        ...current,
      ]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void generate();
    // Run once on mount; regenerate button handles later calls.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <MomentCanvas
      meta={data.meta}
      notifications={notifications}
      preferences={data.preferences}
      sidebarCopy="Marta’s surface uses large readable cards and simple household-care widgets. The generated UI shape is different from Ignat and George."
      sidebarTitle="Large text care center"
      sourceBadges={[
        data.reminders.source,
        data.medication.source,
        data.family.source,
        data.groceries.source,
      ]}
    >
      <AmbientWidgetGrid focusMode={false}>
        <section className="cos-widget-card rounded-[2rem] border border-[color:var(--cos-amber-border)] bg-[color:var(--cos-panel)] p-5 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <GeneratedBadge model={model} source={source} />
              <h1 className="mt-4 text-5xl font-semibold text-[color:var(--cos-text)]">
                Marta’s generated care overview
              </h1>
              <p className="mt-3 max-w-3xl text-xl leading-9 text-[color:var(--cos-muted)]">
                Large text, direct reminders, family context, and approval-first
                messages for an older household member.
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
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[color:var(--cos-amber)] px-5 py-2 font-semibold text-[color:var(--cos-on-amber)] disabled:cursor-wait disabled:opacity-70"
                disabled={loading}
                onClick={() => void generate()}
                type="button"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <RefreshCw className="h-5 w-5" />
                )}
                Regenerate surface
              </button>
            </div>
          </div>
        </section>

        {loading ? (
          <section className="cos-widget-card cos-action-required rounded-[2rem] border-2 border-[color:var(--cos-amber)] bg-[color:var(--cos-panel)] p-8 backdrop-blur-2xl lg:col-span-6 xl:col-span-8">
            <Loader2 className="h-8 w-8 animate-spin text-[color:var(--cos-amber)]" />
            <h2 className="mt-4 text-3xl font-semibold text-[color:var(--cos-text)]">
              Gemini is composing Marta’s large-text UI.
            </h2>
          </section>
        ) : (
          <>
            <PlanTrace plan={plan} source={source} />
            {plan.widgets.map((widget) => (
              <MartaWidget data={data} key={widget.component} widget={widget} />
            ))}
          </>
        )}
      </AmbientWidgetGrid>
    </MomentCanvas>
  );
}

function MartaWidget({
  data,
  widget,
}: {
  data: ReturnType<typeof getMartaDataModel>;
  widget: PersonaWidget;
}) {
  switch (widget.component) {
    case "LargeReminderRail":
      return <LargeReminderRail data={data} />;
    case "MedicationChecklist":
      return <MedicationChecklist data={data} />;
    case "FamilyMessageCard":
      return <FamilyMessageCard data={data} />;
    case "AppointmentCard":
      return <AppointmentCard data={data} />;
    case "GroceryActionCard":
      return <GroceryActionCard data={data} />;
    default:
      return null;
  }
}
