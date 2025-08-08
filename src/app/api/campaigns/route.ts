import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getOrCreateUserDefaultOrganizationId } from "@/lib/org";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const organizationId = await getOrCreateUserDefaultOrganizationId(session.user.id);
  const campaigns = await prisma.campaign.findMany({
    where: { organizationId },
    orderBy: { name: "asc" },
  });
  return NextResponse.json({ campaigns });
}

