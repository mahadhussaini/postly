import Link from "next/link";
import { auth } from "@/lib/auth";
import LogosMarquee from "@/components/marketing/LogosMarquee";
import Stats from "@/components/marketing/Stats";
import FeatureTabs from "@/components/marketing/FeatureTabs";
import Testimonials from "@/components/marketing/Testimonials";
import FAQ from "@/components/marketing/FAQ";

export default async function HomePage() {
  const session = await auth();

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-white to-gray-50 dark:from-black dark:via-black dark:to-gray-950" />
        <div className="pointer-events-none absolute -top-24 right-[-10%] h-[480px] w-[480px] rotate-12 rounded-full bg-gradient-to-tr from-purple-100 to-blue-100 blur-3xl" />
        <div className="mx-auto max-w-6xl px-6 py-6 md:py-10">
          <nav className="flex items-center justify-between py-2">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="inline-block h-6 w-6 rounded bg-black" />
              <span>Postly</span>
            </Link>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <Link href="#features" className="hover:text-black">Features</Link>
              <Link href="/calendar" className="hover:text-black">Calendar</Link>
              <Link href="/ai" className="hover:text-black">AI</Link>
              {session?.user ? (
                <Link href="/dashboard" className="rounded-md border px-3 py-1.5 hover:bg-gray-50">
                  Dashboard
                </Link>
              ) : (
                <Link href="/signin" className="rounded-md border px-3 py-1.5 hover:bg-gray-50">
                  Sign in
                </Link>
              )}
            </div>
          </nav>

          <div className="mt-10 grid gap-10 md:mt-16 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-gray-600">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                AI · Drag-and-drop calendar · Collaboration · Multi-platform
              </div>
              <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                Plan, create, and publish social content — with AI
              </h1>
              <p className="mt-4 text-gray-600">
                A collaborative content calendar that helps teams ideate, schedule, and publish across
                Instagram, X, LinkedIn, and Facebook.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {session?.user ? (
                  <Link href="/calendar" className="rounded-md bg-black px-4 py-2 text-white">
                    Open your Calendar
                  </Link>
                ) : (
                  <Link href="/signin" className="rounded-md bg-black px-4 py-2 text-white">
                    Start free
                  </Link>
                )}
                <Link href="/ai" className="rounded-md border px-4 py-2">Try AI tools</Link>
                <Link href="/billing" className="rounded-md border px-4 py-2">Pricing</Link>
              </div>
              <div className="mt-6 text-sm text-gray-500">Free trial. No credit card required.</div>
            </div>

            {/* Calendar preview card */}
            <div className="rounded-xl border bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between border-b pb-3">
                <div className="font-medium">Content Calendar</div>
                <div className="text-xs text-gray-500">Draft · Scheduled · Published</div>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-1 text-[10px] text-gray-500">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="rounded bg-gray-50 p-2 text-center dark:bg-gray-800">
                    {d}
                  </div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-7 gap-1">
                {Array.from({ length: 14 }).map((_, i) => (
                  <div key={i} className="min-h-[60px] rounded border bg-white p-1 dark:border-gray-800 dark:bg-gray-900">
                    {i % 3 === 0 && (
                      <div className="truncate rounded bg-blue-100 px-1 py-0.5 text-[10px] text-blue-900">
                        IG: New drop teaser
                      </div>
                    )}
                    {i % 5 === 0 && (
                      <div className="mt-1 truncate rounded bg-green-100 px-1 py-0.5 text-[10px] text-green-900">
                        LI: Case study
                      </div>
                    )}
                    {i % 7 === 0 && (
                      <div className="mt-1 truncate rounded bg-gray-200 px-1 py-0.5 text-[10px] text-gray-800">
                        TW: Draft caption
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white dark:bg-black">
        <div className="mx-auto max-w-6xl px-6 py-16">
          {/* Logos */}
          <div className="mb-12">
            <div className="text-center text-xs uppercase tracking-wider text-gray-500">Trusted by modern teams</div>
            <div className="mt-4"><LogosMarquee /></div>
          </div>

          <div className="mb-8 text-center">
            <div className="text-xs uppercase tracking-wider text-gray-500">What’s included</div>
            <h2 className="mt-2 text-2xl font-semibold">The modern social media OS</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            <Feature
              title="AI assistant"
              desc="Generate ideas, captions, and hashtags with one click."
              icon={<span className="text-xl">✨</span>}
            />
            <Feature
              title="Calendar drag & drop"
              desc="Plan a month in minutes and reschedule instantly."
              icon={<span className="text-xl">📅</span>}
            />
            <Feature
              title="Multi-platform"
              desc="Preview and publish to IG, X, LinkedIn, and Facebook."
              icon={<span className="text-xl">📣</span>}
            />
            <Feature
              title="Built for collaboration"
              desc="Comments, version history, and activity logs keep everyone aligned."
              icon={<span className="text-xl">🤝</span>}
            />
            <Feature
              title="Campaigns & filters"
              desc="Filter by platform, campaign, and assignee in one view."
              icon={<span className="text-xl">🎯</span>}
            />
            <Feature
              title="AI hashtags"
              desc="On-brand, platform-safe tags in seconds."
              icon={<span className="text-xl">#</span>}
            />
            <Feature
              title="Secure auth"
              desc="Email/Google login with roles and org workspaces."
              icon={<span className="text-xl">🔐</span>}
            />
            <Feature
              title="Analytics (soon)"
              desc="Track engagement and top-performing posts."
              icon={<span className="text-xl">📈</span>}
            />
          </div>

          {/* Interactive tabs */}
          <div className="mt-10">
            <FeatureTabs />
          </div>

          {/* Stats */}
          <div className="mt-12">
            <Stats />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 text-center">
            <div className="text-xs uppercase tracking-wider text-gray-500">How it works</div>
            <h2 className="mt-2 text-2xl font-semibold">From idea to published — fast</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Step num={1} title="Generate" desc="Use AI to ideate post concepts, captions, hashtags, and image ideas." />
            <Step num={2} title="Plan" desc="Drag posts onto the calendar, assign campaigns and teammates." />
            <Step num={3} title="Publish" desc="Preview per platform and schedule for Instagram, X, LinkedIn & Facebook." />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white dark:bg-black">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold">Ready to streamline your social workflow?</h2>
          <p className="mx-auto mt-2 max-w-2xl text-gray-600">
            Join teams who plan smarter with AI, publish faster with a unified calendar, and collaborate in real time.
          </p>
          <div className="mt-6">
            {session?.user ? (
              <Link href="/calendar" className="rounded-md bg-black px-4 py-2 text-white">
                Open Calendar
              </Link>
            ) : (
              <Link href="/signin" className="rounded-md bg-black px-4 py-2 text-white">
                Start free
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 text-center">
            <div className="text-xs uppercase tracking-wider text-gray-500">What customers say</div>
            <h2 className="mt-2 text-2xl font-semibold">Teams love Postly</h2>
          </div>
          <Testimonials />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 text-center">
            <div className="text-xs uppercase tracking-wider text-gray-500">FAQ</div>
            <h2 className="mt-2 text-2xl font-semibold">Answers to common questions</h2>
          </div>
          <FAQ />
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-gray-500">
          <div className="flex items-center justify-between">
            <span>© {new Date().getFullYear()} Postly</span>
            <div className="flex items-center gap-4">
              <Link href="/ai" className="hover:text-black">AI</Link>
              <Link href="/calendar" className="hover:text-black">Calendar</Link>
              <Link href="/signin" className="hover:text-black">Sign in</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Feature({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border p-4">
      <div className="flex items-center gap-2">
        <div className="grid h-8 w-8 place-items-center rounded bg-gray-100">{icon}</div>
        <div className="font-medium">{title}</div>
      </div>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}

function Step({
  num,
  title,
  desc,
}: {
  num: number;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-lg border bg-white p-4">
      <div className="flex items-center gap-3">
        <div className="grid h-8 w-8 place-items-center rounded-full bg-black text-white text-sm">
          {num}
        </div>
        <div className="font-medium">{title}</div>
      </div>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}

