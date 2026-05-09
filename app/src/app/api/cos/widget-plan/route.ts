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

export async function POST() {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

  if (!apiKey) {
    return fallbackResponse("No GEMINI_API_KEY or GOOGLE_API_KEY found.", model);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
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
        generatedBy: `gemini:${model}`,
      },
    });
  } catch (error) {
    const detail =
      error instanceof Error ? error.message : "Unknown Gemini planner error.";
    return fallbackResponse(`Gemini planner fallback: ${detail}`, model);
  }
}
