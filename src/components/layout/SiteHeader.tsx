import Link from "next/link";
import { auth } from "@/lib/auth";
import ThemeToggle from "@/components/layout/ThemeToggle";

export default async function SiteHeader() {
  const session = await auth();
  return (
    <header className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-gray-800 dark:bg-black/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="inline-block h-6 w-6 rounded bg-black dark:bg-white" />
          <span>Postly</span>
        </Link>
        <nav className="hidden items-center gap-4 text-sm text-gray-600 md:flex dark:text-gray-300">
          <Link href="/#features" className="hover:text-black dark:hover:text-white">Features</Link>
          <Link href="/calendar" className="hover:text-black dark:hover:text-white">Calendar</Link>
          <Link href="/ai" className="hover:text-black dark:hover:text-white">AI</Link>
          <Link href="/billing" className="hover:text-black dark:hover:text-white">Pricing</Link>
          {session?.user ? (
            <Link href="/dashboard" className="rounded-md border px-3 py-1.5 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800">Dashboard</Link>
          ) : (
            <Link href="/signin" className="rounded-md border px-3 py-1.5 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800">Sign in</Link>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

