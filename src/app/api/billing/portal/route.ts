import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getStripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { getOrCreateUserDefaultOrganizationId } from "@/lib/org";

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const organizationId = await getOrCreateUserDefaultOrganizationId(session.user.id);
  const sub = await prisma.subscription.findFirst({ where: { organizationId } });
  if (!sub?.stripeCustomerId) return NextResponse.json({ error: "No customer" }, { status: 400 });

  const stripe = getStripe();
  const portal = await stripe.billingPortal.sessions.create({
    customer: sub.stripeCustomerId,
    return_url: `${process.env.NEXTAUTH_URL}/billing`,
  });

  return NextResponse.json({ url: portal.url });
}

