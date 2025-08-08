import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getOrCreateUserDefaultOrganizationId } from "@/lib/org";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const organizationId = await getOrCreateUserDefaultOrganizationId(session.user.id);

  const memberships = await prisma.membership.findMany({
    where: { organizationId },
    include: { user: true },
  });

  const users = memberships.map((m) => ({ id: m.user.id, name: m.user.name, email: m.user.email }));
  return NextResponse.json({ users });
}

