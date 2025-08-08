import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getOrCreateUserDefaultOrganizationId } from "@/lib/org";
import { startOfMonth, endOfMonth } from "date-fns";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const {
    text = "",
    platform = "INSTAGRAM",
    scheduledAt,
    campaignId,
    teamId,
    status = "DRAFT",
  } = body ?? {};

  const organizationId = await getOrCreateUserDefaultOrganizationId(session.user.id);

  // Enforce plan limits (simple monthly post limit)
  const monthStart = startOfMonth(new Date());
  const monthEnd = endOfMonth(new Date());
  const sub = await (prisma as any).subscription.findFirst({ where: { organizationId } });
  const plan = (sub?.plan ?? "free").toLowerCase();
  const limit = plan === "premium" ? 1000 : plan === "basic" ? 200 : 30;
  const count = await prisma.post.count({ where: { organizationId, scheduledAt: { gte: monthStart, lte: monthEnd } } });
  if (count >= limit) {
    return NextResponse.json({ error: "Monthly post limit reached for your plan." }, { status: 402 });
  }

  const post = await prisma.post.create({
    data: {
      organizationId,
      authorId: session.user.id,
      text,
      platform,
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
      campaignId: campaignId ?? null,
      teamId: teamId ?? null,
      status,
      mediaUrls: [],
    },
  });

  // Initial version snapshot
  await prisma.postVersion.create({
    data: {
      postId: post.id,
      editorId: session.user.id,
      text: post.text,
      mediaUrls: post.mediaUrls,
    },
  });

  // Activity log
  await prisma.activityLog.create({
    data: {
      userId: session.user.id,
      organizationId,
      action: "POST_CREATED",
      entityType: "Post",
      entityId: post.id,
      metadata: { platform: post.platform, status: post.status },
    },
  });

  return NextResponse.json({ post }, { status: 201 });
}

