import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getOpenAIClient } from "@/lib/openai";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { prompt = "", platform = "generic", tone = "friendly", length = "short", includeEmojis = true, link } = await req.json();

  const guidelines = `Write ${platform} captions. Tone: ${tone}. Length: ${length}. ${includeEmojis ? "Include tasteful emojis." : "No emojis."} If link is provided, include a natural CTA.`;
  const system = `You output JSON with a 'suggestions' array of 3-5 caption strings. No extra fields.`;
  const user = JSON.stringify({ prompt, platform, tone, length, link });

  const openai = getOpenAIClient();
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.8,
    messages: [
      { role: "system", content: `${system}\n${guidelines}` },
      { role: "user", content: user },
    ],
    response_format: { type: "json_object" },
  });

  let suggestions: string[] = [];
  const content = completion.choices[0]?.message?.content ?? "";
  try {
    const parsed = JSON.parse(content);
    suggestions = Array.isArray(parsed?.suggestions) ? parsed.suggestions : [];
  } catch {
    suggestions = content.split(/\n|\r/).map((s) => s.trim()).filter(Boolean).slice(0, 5);
  }
  return NextResponse.json({ suggestions });
}

