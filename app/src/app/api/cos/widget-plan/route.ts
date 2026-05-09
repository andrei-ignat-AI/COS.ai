import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { zodToJsonSchema } from "zod-to-json-schema";
import {
  completeResolverWidgetPlan,
  getDefaultResolverWidgetPlan,
  getPlannerPrompt,
  resolverWidgetPlanSchema,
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

export async function POST() {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const plannerClient = createPlannerClient();

  if (!plannerClient) {
    return fallbackResponse(
      "No Gemini credentials found. Set GOOGLE_API_KEY for Vertex Express, or GOOGLE_CLOUD_PROJECT/GOOGLE_CLOUD_LOCATION for Vertex ADC.",
      model,
    );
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
