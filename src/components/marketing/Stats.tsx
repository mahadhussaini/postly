export default function Stats() {
  const items = [
    { label: "Teams onboarded", value: "1,200+" },
    { label: "Posts scheduled", value: "3.4M" },
    { label: "Avg. time saved", value: "12h/week" },
    { label: "AI prompts run", value: "8.9M" },
  ];
  return (
    <div className="grid gap-6 md:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="rounded-xl border bg-white p-5 text-center dark:border-gray-800 dark:bg-gray-900">
          <div className="text-3xl font-semibold">{s.value}</div>
          <div className="mt-1 text-sm text-gray-600 dark:text-gray-300">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

