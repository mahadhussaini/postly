"use client";
import { useState } from "react";

const TABS = [
  {
    key: "ai",
    title: "AI Assistant",
    desc: "Generate ideas, captions, hashtags, and image prompts tuned to each platform.",
    icon: "✨",
  },
  {
    key: "calendar",
    title: "Content Calendar",
    desc: "Drag-and-drop scheduling with filters for platform, campaign, and assignee.",
    icon: "📅",
  },
  {
    key: "collab",
    title: "Collaboration",
    desc: "Comment threads, version history, and activity logs keep everyone in sync.",
    icon: "🤝",
  },
];

export default function FeatureTabs() {
  const [active, setActive] = useState("ai");
  const current = TABS.find((t) => t.key === active)!;
  return (
    <div className="rounded-xl border bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex flex-wrap items-center gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={`rounded-full px-3 py-1 text-sm ${active === t.key ? "bg-black text-white dark:bg-white dark:text-black" : "border dark:border-gray-700"}`}
          >
            <span className="mr-1">{t.icon}</span>
            {t.title}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <div className="text-lg font-medium">{current.title}</div>
        <p className="mt-1 text-gray-600 dark:text-gray-300">{current.desc}</p>
        <div className="mt-3 h-40 rounded-lg border bg-gray-50 dark:border-gray-700 dark:bg-gray-800" />
      </div>
    </div>
  );
}

