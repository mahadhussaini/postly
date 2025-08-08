import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getOpenAIClient } from "@/lib/openai";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { topic = "", platform = "generic", numTags = 10 } = await req.json();

  const system = `Return a JSON object { "hashtags": string[] } containing ${numTags} platform-appropriate hashtags for ${platform}. Only include valid hashtags beginning with #, without spaces.`;
  const user = topic;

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

  let hashtags: string[] = [];
  const content = completion.choices[0]?.message?.content ?? "";
  try {
    const parsed = JSON.parse(content);
    hashtags = Array.isArray(parsed?.hashtags) ? parsed.hashtags : [];
  } catch {
    hashtags = content
      .split(/\s|,|\n/)
      .map((s) => s.trim())
      .filter((s) => s.startsWith("#"));
  }
  return NextResponse.json({ hashtags: hashtags.slice(0, numTags) });
}

