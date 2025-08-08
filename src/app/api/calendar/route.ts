import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getOrCreateUserDefaultOrganizationId } from "@/lib/org";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const start = new Date(searchParams.get("start") ?? "");
  const end = new Date(searchParams.get("end") ?? "");
  const platform = searchParams.get("platform") ?? undefined;
  const campaignId = searchParams.get("campaignId") ?? undefined;
  const userId = searchParams.get("userId") ?? undefined;

  const organizationId = await getOrCreateUserDefaultOrganizationId(session.user.id);

  const where: any = {
    organizationId,
  };
  if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
    where.scheduledAt = { gte: start, lte: end };
  }
  if (platform) where.platform = platform;
  if (campaignId) where.campaignId = campaignId;
  if (userId) where.authorId = userId;

  try {
    const posts = await prisma.post.findMany({
      where,
      include: { campaign: true },
      orderBy: { scheduledAt: "asc" },
    });
    return NextResponse.json({ posts });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message ?? "Server error" }, { status: 500 });
  }
}

