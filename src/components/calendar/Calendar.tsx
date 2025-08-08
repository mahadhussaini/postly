"use client";
import { useEffect, useMemo, useState } from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  format,
} from "date-fns";
import { Filters as FiltersBar } from "./Filters";

type Post = {
  id: string;
  text: string | null;
  platform: string;
  status: string;
  scheduledAt: string | null;
  campaign?: { id: string; name: string | null; color?: string | null } | null;
};

type Filters = {
  platform?: string;
  campaignId?: string;
  userId?: string;
};

const statusColor: Record<string, string> = {
  DRAFT: "bg-gray-200 text-gray-800",
  SCHEDULED: "bg-blue-200 text-blue-900",
  PUBLISHED: "bg-green-200 text-green-900",
};

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [filters, setFilters] = useState<Filters>({});
  const [posts, setPosts] = useState<Post[]>([]);

  const { monthStart, monthEnd, gridStart, gridEnd } = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
    return { monthStart, monthEnd, gridStart, gridEnd };
  }, [currentMonth]);

  useEffect(() => {
    const qs = new URLSearchParams();
    qs.set("start", gridStart.toISOString());
    qs.set("end", gridEnd.toISOString());
    if (filters.platform) qs.set("platform", filters.platform);
    if (filters.campaignId) qs.set("campaignId", filters.campaignId);
    if (filters.userId) qs.set("userId", filters.userId);
    fetch(`/api/calendar?${qs.toString()}`)
      .then((r) => r.json())
      .then((d) => setPosts(d.posts ?? []));
  }, [gridStart, gridEnd, filters]);

  const days: Date[] = useMemo(() => {
    const out: Date[] = [];
    let day = gridStart;
    while (day <= gridEnd) {
      out.push(day);
      day = addDays(day, 1);
    }
    return out;
  }, [gridStart, gridEnd]);

  function onDropToDay(e: React.DragEvent<HTMLDivElement>, day: Date) {
    e.preventDefault();
    const postId = e.dataTransfer.getData("text/postId");
    if (!postId) return;
    const original = e.dataTransfer.getData("text/scheduledAt");
    let newDate = day;
    if (original) {
      const originalDate = new Date(original);
      newDate = new Date(
        day.getFullYear(),
        day.getMonth(),
        day.getDate(),
        originalDate.getHours(),
        originalDate.getMinutes(),
        0,
        0
      );
    }
    fetch(`/api/posts/${postId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scheduledAt: newDate.toISOString(), status: "SCHEDULED" }),
    }).then(() => {
      // refresh
      const qs = new URLSearchParams();
      qs.set("start", gridStart.toISOString());
      qs.set("end", gridEnd.toISOString());
      if (filters.platform) qs.set("platform", filters.platform);
      if (filters.campaignId) qs.set("campaignId", filters.campaignId);
      if (filters.userId) qs.set("userId", filters.userId);
      fetch(`/api/calendar?${qs.toString()}`)
        .then((r) => r.json())
        .then((d) => setPosts(d.posts ?? []));
    });
  }

  function DayCell({ day }: { day: Date }) {
    const today = new Date();
    const dayPosts = posts.filter((p) => p.scheduledAt && new Date(p.scheduledAt).toDateString() === day.toDateString());
    return (
      <div
        className={`min-h-[120px] border p-2 align-top ${isSameMonth(day, monthStart) ? "bg-white" : "bg-gray-50"}`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => onDropToDay(e, day)}
      >
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{format(day, "d")}</span>
          {day.toDateString() === today.toDateString() && (
            <span className="rounded-full bg-gray-200 px-2 py-0.5">Today</span>
          )}
        </div>
        <div className="mt-2 space-y-1">
          {dayPosts.map((p) => (
            <div
              key={p.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("text/postId", p.id);
                if (p.scheduledAt) e.dataTransfer.setData("text/scheduledAt", p.scheduledAt);
              }}
              className={`text-xs rounded px-2 py-1 cursor-move ${statusColor[p.status] ?? "bg-gray-100"}`}
              title={p.text ?? "(no caption)"}
            >
              <a href={`/posts/${p.id}`} className="flex items-center justify-between gap-2 hover:underline">
                <span className="truncate max-w-[120px]">{p.text || "(caption)"}</span>
                <span className="uppercase text-[10px] tracking-wide">{p.platform}</span>
              </a>
              {p.campaign?.name && (
                <div className="text-[10px] text-gray-600">{p.campaign.name}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <button className="border rounded px-2 py-1 dark:border-gray-700 dark:hover:bg-gray-800" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
            Prev
          </button>
          <div className="font-semibold">{format(currentMonth, "MMMM yyyy")}</div>
          <button className="border rounded px-2 py-1 dark:border-gray-700 dark:hover:bg-gray-800" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
            Next
          </button>
        </div>
        <FiltersBar value={filters} onChange={setFilters} />
      </div>

      <div className="grid grid-cols-7 gap-0 text-xs font-medium text-gray-500 dark:text-gray-300">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="border p-2 bg-gray-50 dark:border-gray-700 dark:bg-gray-900">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0">
        {days.map((day) => (
          <DayCell key={day.toISOString()} day={day} />
        ))}
      </div>
    </div>
  );
}

