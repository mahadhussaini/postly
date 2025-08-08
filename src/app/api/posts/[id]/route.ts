import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const updateData: any = {};
  if (body.text !== undefined) updateData.text = body.text;
  if (body.platform !== undefined) updateData.platform = body.platform;
  if (body.status !== undefined) updateData.status = body.status;
  if (body.scheduledAt !== undefined)
    updateData.scheduledAt = body.scheduledAt ? new Date(body.scheduledAt) : null;
  if (body.campaignId !== undefined) updateData.campaignId = body.campaignId ?? null;
  if (body.teamId !== undefined) updateData.teamId = body.teamId ?? null;

  const post = await prisma.post.update({
    where: { id: params.id },
    data: updateData,
  });

  // Create version snapshot (only if relevant fields changed)
  await prisma.postVersion.create({
    data: {
      postId: post.id,
      editorId: session.user.id,
      text: post.text,
      mediaUrls: post.mediaUrls,
    },
  });

  // Log activity
  await prisma.activityLog.create({
    data: {
      userId: session.user.id,
      organizationId: post.organizationId,
      action: "POST_UPDATED",
      entityType: "Post",
      entityId: post.id,
      metadata: updateData,
    },
  });

  return NextResponse.json({ post });
}

