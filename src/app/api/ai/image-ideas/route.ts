import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getOpenAIClient } from "@/lib/openai";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { topic = "", style = "modern", platform = "generic", numIdeas = 8 } = await req.json();

  const system = `Return a JSON object { "ideas": string[] } of ${numIdeas} concrete, visual image concepts tailored to ${platform}, in the '${style}' style. No prose.`;
  const user = topic;

  const openai = getOpenAIClient();
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.8,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    response_format: { type: "json_object" },
  });

  let ideas: string[] = [];
  const content = completion.choices[0]?.message?.content ?? "";
  try {
    const parsed = JSON.parse(content);
    ideas = Array.isArray(parsed?.ideas) ? parsed.ideas : [];
  } catch {
    ideas = content.split(/\n|\r/).map((s) => s.trim()).filter(Boolean).slice(0, numIdeas);
  }
  return NextResponse.json({ ideas });
}

