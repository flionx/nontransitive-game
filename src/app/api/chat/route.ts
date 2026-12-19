import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { buildSystemPrompt, chatRequestSchema } from "@/features/help-chat";

export const MAX_DURATION = 30;

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;
  if (!apiKey || !model)
    return Response.json({ error: "Assistant is not configured" }, { status: 500 });

  const parsed = chatRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });
  const { moves, messages } = parsed.data;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const stream = await ai.models.generateContentStream({
      model,
      contents: messages.map(({ role, text }) => ({
        role: role === "user" ? "user" : "model",
        parts: [{ text }]
      })),
      config: {
        systemInstruction: buildSystemPrompt(moves),
        thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL }
      }
    });

    const encoder = new TextEncoder();
    const body = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            if (chunk.text) controller.enqueue(encoder.encode(chunk.text));
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      }
    });

    return new Response(body, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform"
      }
    });
  } catch {
    return Response.json({ error: "Assistant is unavailable" }, { status: 502 });
  }
}
