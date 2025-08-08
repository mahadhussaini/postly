import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t bg-gray-50 dark:border-gray-800 dark:bg-black">
      <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-gray-500 dark:text-gray-400">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <span>© {new Date().getFullYear()} Postly</span>
          <div className="flex items-center gap-4">
            <Link href="/ai" className="hover:text-black dark:hover:text-white">AI</Link>
            <Link href="/calendar" className="hover:text-black dark:hover:text-white">Calendar</Link>
            <Link href="/billing" className="hover:text-black dark:hover:text-white">Pricing</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

