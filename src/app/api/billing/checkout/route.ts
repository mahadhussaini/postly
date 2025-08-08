import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getStripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { getOrCreateUserDefaultOrganizationId } from "@/lib/org";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { priceId, successUrl, cancelUrl } = await req.json();
  if (!priceId) return NextResponse.json({ error: "Missing priceId" }, { status: 400 });

  const stripe = getStripe();
  const organizationId = await getOrCreateUserDefaultOrganizationId(session.user.id);

  // Ensure a customer exists
  let subscription = await prisma.subscription.findFirst({ where: { organizationId } });
  let customerId = subscription?.stripeCustomerId ?? null;
  if (!customerId) {
    const customer = await stripe.customers.create({
      email: session.user.email ?? undefined,
      metadata: { organizationId },
    });
    customerId = customer.id;
    subscription = await prisma.subscription.create({
      data: {
        organizationId,
        userId: session.user.id,
        stripeCustomerId: customerId,
        plan: "free",
        status: "trialing",
      },
    });
  }

  const checkout = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl ?? `${process.env.NEXTAUTH_URL}/billing?success=true`,
    cancel_url: cancelUrl ?? `${process.env.NEXTAUTH_URL}/billing?canceled=true`,
    metadata: { organizationId },
  });

  return NextResponse.json({ url: checkout.url });
}

