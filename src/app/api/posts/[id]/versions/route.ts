import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const versions = await prisma.postVersion.findMany({
    where: { postId: params.id },
    orderBy: { createdAt: "desc" },
    include: { editor: true },
  });
  return NextResponse.json({ versions });
}

