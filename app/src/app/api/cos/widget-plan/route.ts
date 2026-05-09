import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { zodToJsonSchema } from "zod-to-json-schema";
import {
  completeResolverWidgetPlan,
  completePersonaWidgetPlan,
  getDefaultResolverWidgetPlan,
  getDefaultPersonaWidgetPlan,
  getPersonaPlannerPrompt,
  getPlannerPrompt,
  personaWidgetPlanSchema,
  resolverWidgetPlanSchema,
  type PersonaId,
  type PersonaPlanApiResponse,
  type PersonaStage,
  type WidgetPlanApiResponse,
} from "@/lib/cos";

export const runtime = "nodejs";

type PlannerClient = {
  ai: GoogleGenAI;
  mode: string;
};

function envFlag(value: string | undefined) {
  return value === "1" || value?.toLowerCase() === "true";
}

function fallbackResponse(
  reason: string,
  model: string,
): NextResponse<WidgetPlanApiResponse> {
  return NextResponse.json({
    ok: true,
    source: "fallback",
    model,
    reason,
    plan: getDefaultResolverWidgetPlan(reason),
  });
}

function personaFallbackResponse(
  reason: string,
  model: string,
  personaId: PersonaId,
  stage: PersonaStage,
): NextResponse<PersonaPlanApiResponse> {
  return NextResponse.json({
    ok: true,
    source: "fallback",
    model,
    reason,
    plan: getDefaultPersonaWidgetPlan(personaId, stage, reason),
  });
}

function createPlannerClient(): PlannerClient | null {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  const project = process.env.GOOGLE_CLOUD_PROJECT;
  const location = process.env.GOOGLE_CLOUD_LOCATION || "global";
  const useVertex =
    envFlag(process.env.GOOGLE_GENAI_USE_VERTEXAI) || Boolean(project);

  if (useVertex && project) {
    return {
      ai: new GoogleGenAI({
        vertexai: true,
        project,
        location,
      }),
      mode: `vertex:${location}`,
    };
  }

  if (useVertex && apiKey) {
    return {
      ai: new GoogleGenAI({
        vertexai: true,
        apiKey,
      }),
      mode: "vertex-express",
    };
  }

  if (apiKey) {
    return {
      ai: new GoogleGenAI({ apiKey }),
      mode: "developer-api",
    };
  }

  return null;
}

export async function POST(request: Request) {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash-lite";
  const plannerClient = createPlannerClient();
  const requestBody = await parseRequestBody(request);
  const personaId = normalizePersonaId(requestBody.personaId);
  const personaStage = normalizePersonaStage(personaId, requestBody.stage);

  if (!plannerClient) {
    if (personaId !== "ignat") {
      return personaFallbackResponse(
        "No Gemini credentials found. Set GOOGLE_API_KEY for Vertex Express, or GOOGLE_CLOUD_PROJECT/GOOGLE_CLOUD_LOCATION for Vertex ADC.",
        model,
        personaId,
        personaStage,
      );
    }

    return fallbackResponse(
      "No Gemini credentials found. Set GOOGLE_API_KEY for Vertex Express, or GOOGLE_CLOUD_PROJECT/GOOGLE_CLOUD_LOCATION for Vertex ADC.",
      model,
    );
  }

  if (personaId !== "ignat") {
    return generatePersonaPlan(plannerClient, model, personaId, personaStage);
  }

  try {
    const response = await plannerClient.ai.models.generateContent({
      model,
      contents: getPlannerPrompt(),
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(resolverWidgetPlanSchema),
      },
    });

    const text = response.text;
    if (!text) {
      return fallbackResponse("Gemini returned an empty planner response.", model);
    }

    const parsedJson: unknown = JSON.parse(text);
    const parsedPlan = resolverWidgetPlanSchema.safeParse(parsedJson);
    if (!parsedPlan.success) {
      return fallbackResponse("Gemini planner response failed schema validation.", model);
    }

    return NextResponse.json({
      ok: true,
      source: "gemini",
      model,
      plan: {
        ...completeResolverWidgetPlan(parsedPlan.data),
        generatedBy: `${plannerClient.mode}:${model}`,
      },
    });
  } catch (error) {
    const detail =
      error instanceof Error ? error.message : "Unknown Gemini planner error.";
    return fallbackResponse(
      `Gemini planner fallback (${plannerClient.mode}): ${detail}`,
      model,
    );
  }
}

async function generatePersonaPlan(
  plannerClient: PlannerClient,
  model: string,
  personaId: Exclude<PersonaId, "ignat">,
  stage: PersonaStage,
): Promise<NextResponse<PersonaPlanApiResponse>> {
  try {
    const response = await plannerClient.ai.models.generateContent({
      model,
      contents: getPersonaPlannerPrompt(personaId, stage),
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: zodToJsonSchema(personaWidgetPlanSchema),
      },
    });

    const text = response.text;
    if (!text) {
      return personaFallbackResponse(
        "Gemini returned an empty persona planner response.",
        model,
        personaId,
        stage,
      );
    }

    const parsedJson: unknown = JSON.parse(text);
    const parsedPlan = personaWidgetPlanSchema.safeParse(parsedJson);
    if (!parsedPlan.success) {
      return personaFallbackResponse(
        "Gemini persona planner response failed schema validation.",
        model,
        personaId,
        stage,
      );
    }

    return NextResponse.json({
      ok: true,
      source: "gemini",
      model,
      plan: {
        ...completePersonaWidgetPlan(parsedPlan.data, personaId, stage),
        generatedBy: `${plannerClient.mode}:${model}`,
      },
    });
  } catch (error) {
    const detail =
      error instanceof Error ? error.message : "Unknown Gemini planner error.";
    return personaFallbackResponse(
      `Gemini persona planner fallback (${plannerClient.mode}): ${detail}`,
      model,
      personaId,
      stage,
    );
  }
}

async function parseRequestBody(request: Request): Promise<{
  personaId?: unknown;
  stage?: unknown;
}> {
  try {
    return (await request.json()) as { personaId?: unknown; stage?: unknown };
  } catch {
    return {};
  }
}

function normalizePersonaId(value: unknown): PersonaId {
  if (value === "george" || value === "marta") return value;
  return "ignat";
}

function normalizePersonaStage(
  personaId: PersonaId,
  value: unknown,
): PersonaStage {
  if (personaId === "george" && value === "stockOverview") {
    return "stockOverview";
  }

  if (personaId === "marta") {
    return "care";
  }

  return "briefing";
}
