import Link from "next/link";
import { auth } from "@/lib/auth";

export default async function AppSidebar() {
  const session = await auth();
  return (
    <aside className="hidden w-60 shrink-0 border-r bg-white md:block">
      <div className="p-4">
        <div className="text-sm text-gray-600">Workspace</div>
        <div className="mt-1 text-sm font-medium">{session?.user?.email ?? "Signed out"}</div>
      </div>
      <nav className="px-2">
        <SidebarLink href="/dashboard" label="Dashboard" />
        <SidebarLink href="/calendar" label="Calendar" />
        <SidebarLink href="/ai" label="AI" />
        <SidebarLink href="/billing" label="Billing" />
      </nav>
    </aside>
  );
}

function SidebarLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="block rounded px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
    >
      {label}
    </Link>
  );
}

