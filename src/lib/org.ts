import { prisma } from "./prisma";

export async function getOrCreateUserDefaultOrganizationId(userId: string): Promise<string> {
  const membership = await prisma.membership.findFirst({
    where: { userId },
    select: { organizationId: true },
  });
  if (membership) return membership.organizationId;

  const slug = `personal-${userId.slice(0, 8)}`;
  const organization = await prisma.organization.create({
    data: {
      name: "Personal",
      slug,
      memberships: {
        create: {
          userId,
          role: "ADMIN",
        },
      },
    },
  });
  return organization.id;
}

