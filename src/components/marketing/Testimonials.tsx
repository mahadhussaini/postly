export default function Testimonials() {
  const items = [
    {
      quote: "Postly’s AI shaved hours off our weekly planning.",
      name: "Alex Chen",
      title: "Head of Marketing, Hooli",
    },
    {
      quote: "The calendar and collaboration features are spot on.",
      name: "Priya Kapoor",
      title: "Social Lead, Acme",
    },
    {
      quote: "We ship more content, faster — with fewer meetings.",
      name: "Diego Rivera",
      title: "Creative Director, Globex",
    },
  ];
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((t) => (
        <div key={t.name} className="rounded-xl border bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <div className="text-sm text-gray-700 dark:text-gray-300">“{t.quote}”</div>
          <div className="mt-3 text-sm font-medium">{t.name}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">{t.title}</div>
        </div>
      ))}
    </div>
  );
}

