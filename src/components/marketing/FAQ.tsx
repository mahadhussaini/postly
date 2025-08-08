export default function FAQ() {
  const items = [
    { q: "Do I need a credit card for the trial?", a: "No. Start free without a card." },
    { q: "Which platforms are supported?", a: "Instagram, X (Twitter), LinkedIn, and Facebook." },
    { q: "Can I invite my team?", a: "Yes. Roles include Admin, Editor, and Viewer." },
    { q: "Do you support AI image generation?", a: "We provide image ideas; generation via integrations is coming soon." },
  ];
  return (
    <div className="divide-y rounded-xl border bg-white dark:divide-gray-800 dark:border-gray-800 dark:bg-gray-900">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="cursor-pointer list-none px-5 py-4 font-medium">
            <span className="group-open:text-black text-gray-800 dark:text-gray-200 dark:group-open:text-white">{f.q}</span>
          </summary>
          <div className="px-5 pb-4 text-sm text-gray-600 dark:text-gray-300">{f.a}</div>
        </details>
      ))}
    </div>
  );
}

