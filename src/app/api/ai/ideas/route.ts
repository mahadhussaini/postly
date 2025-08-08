import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getOpenAIClient } from "@/lib/openai";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const platform = searchParams.get("platform") || "generic";
  const industry = searchParams.get("industry") || "any";
  const campaignName = searchParams.get("campaignName") || undefined;
  const tone = searchParams.get("tone") || "neutral";
  const numIdeas = Math.min(Number(searchParams.get("numIdeas") || 10), 20);

  const system = `You are a social media strategist generating concise, actionable post ideas as a JSON array of strings. No prose, no markdown. Include variety: educational, entertaining, conversational, CTA.`;
  const user = `Platform: ${platform}\nIndustry: ${industry}\nCampaign: ${campaignName ?? "n/a"}\nTone: ${tone}\nCount: ${numIdeas}\nReturn strictly a JSON array of ${numIdeas} short ideas.`;

  const openai = getOpenAIClient();
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.7,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    response_format: { type: "json_object" },
  });

  let ideas: string[] = [];
  const content = completion.choices[0]?.message?.content ?? "";
  try {
    // content may be a JSON object or array; normalize
    const parsed = JSON.parse(content);
    ideas = Array.isArray(parsed) ? parsed : Array.isArray(parsed.ideas) ? parsed.ideas : [];
  } catch {
    // best-effort fallback by splitting lines
    ideas = content.split(/\n|\r/).map((s) => s.replace(/^[-*\d\.\)\s]+/, "").trim()).filter(Boolean);
  }

  return NextResponse.json({ ideas: ideas.slice(0, numIdeas) });
}

