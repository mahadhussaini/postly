import AppSidebar from "./AppSidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-56px-64px)] bg-gray-50">
      <AppSidebar />
      <div className="w-full max-w-full">{children}</div>
    </div>
  );
}

