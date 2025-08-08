import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const comments = await prisma.comment.findMany({
    where: { postId: params.id },
    include: { author: true },
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json({ comments });
}

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { body } = await req.json();
  if (!body || typeof body !== "string") {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const post = await prisma.post.findUnique({ where: { id: params.id } });
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const comment = await prisma.comment.create({
    data: {
      postId: params.id,
      authorId: session.user.id,
      body,
    },
  });

  await prisma.activityLog.create({
    data: {
      userId: session.user.id,
      organizationId: post.organizationId,
      action: "COMMENT_CREATED",
      entityType: "Post",
      entityId: params.id,
      metadata: { commentId: comment.id },
    },
  });

  return NextResponse.json({ comment }, { status: 201 });
}

