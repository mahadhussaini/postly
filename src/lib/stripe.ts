import Stripe from "stripe";

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  return new Stripe(key, { apiVersion: "2024-06-20" });
}

export const PLANS = {
  free: {
    name: "Free",
    priceId: process.env.STRIPE_PRICE_FREE || "",
    monthlyPostLimit: 30,
    aiRequests: 100,
  },
  basic: {
    name: "Basic",
    priceId: process.env.STRIPE_PRICE_BASIC || "",
    monthlyPostLimit: 200,
    aiRequests: 2000,
  },
  premium: {
    name: "Premium",
    priceId: process.env.STRIPE_PRICE_PREMIUM || "",
    monthlyPostLimit: 1000,
    aiRequests: 10000,
  },
} as const;

