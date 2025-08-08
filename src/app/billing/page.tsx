"use client";
import { useState } from "react";

export default function BillingPage() {
  const [loading, setLoading] = useState<string | null>(null);

  async function goCheckout(priceId: string) {
    setLoading(priceId);
    const res = await fetch("/api/billing/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priceId }),
    });
    const data = await res.json();
    setLoading(null);
    if (data.url) window.location.href = data.url;
  }

  async function goPortal() {
    setLoading("portal");
    const res = await fetch("/api/billing/portal", { method: "POST" });
    const data = await res.json();
    setLoading(null);
    if (data.url) window.location.href = data.url;
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-semibold">Billing</h1>
      <p className="mt-2 text-gray-600">Choose a plan that fits your team.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <PlanCard title="Free" price="$0" features={["30 posts/mo", "100 AI requests/mo"]}>
          <button className="w-full rounded border px-3 py-2">Current plan</button>
        </PlanCard>
        <PlanCard title="Basic" price="$19" features={["200 posts/mo", "2,000 AI requests/mo"]}>
          <button
            className="w-full rounded bg-black px-3 py-2 text-white"
            onClick={() => goCheckout(process.env.NEXT_PUBLIC_STRIPE_PRICE_BASIC || "")}
            disabled={loading === (process.env.NEXT_PUBLIC_STRIPE_PRICE_BASIC || "")}
          >
            {loading === (process.env.NEXT_PUBLIC_STRIPE_PRICE_BASIC || "") ? "Redirecting…" : "Subscribe"}
          </button>
        </PlanCard>
        <PlanCard title="Premium" price="$49" features={["1000 posts/mo", "10,000 AI requests/mo"]}>
          <button
            className="w-full rounded bg-black px-3 py-2 text-white"
            onClick={() => goCheckout(process.env.NEXT_PUBLIC_STRIPE_PRICE_PREMIUM || "")}
            disabled={loading === (process.env.NEXT_PUBLIC_STRIPE_PRICE_PREMIUM || "")}
          >
            {loading === (process.env.NEXT_PUBLIC_STRIPE_PRICE_PREMIUM || "") ? "Redirecting…" : "Subscribe"}
          </button>
        </PlanCard>
      </div>

      <div className="mt-6">
        <button className="rounded border px-3 py-2" onClick={goPortal} disabled={loading === "portal"}>
          {loading === "portal" ? "Opening portal…" : "Manage subscription"}
        </button>
      </div>
    </main>
  );
}

function PlanCard({ title, price, features, children }: { title: string; price: string; features: string[]; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-white p-5">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-1 text-3xl font-semibold">{price}<span className="text-base font-normal text-gray-500">/mo</span></div>
      <ul className="mt-3 space-y-1 text-sm text-gray-600">
        {features.map((f) => (
          <li key={f}>• {f}</li>
        ))}
      </ul>
      <div className="mt-4">{children}</div>
    </div>
  );
}

