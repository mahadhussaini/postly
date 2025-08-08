"use client";
import { useEffect, useState } from "react";

type Post = {
  id: string;
  text: string | null;
  platform: string;
  status: string;
  scheduledAt: string | null;
  campaignId: string | null;
};

type Campaign = { id: string; name: string };

export function PostEditor({ postId }: { postId: string }) {
  const [post, setPost] = useState<Post | null>(null);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  useEffect(() => {
    async function load() {
      const [postRes, campaignsRes] = await Promise.all([
        fetch(`/api/calendar?start=1970-01-01T00:00:00.000Z&end=2970-01-01T00:00:00.000Z`).then((r) => r.json()),
        fetch(`/api/campaigns`).then((r) => r.json()),
      ]);
      const found = (postRes.posts ?? []).find((p: any) => p.id === postId);
      if (found) setPost({
        id: found.id,
        text: found.text,
        platform: found.platform,
        status: found.status,
        scheduledAt: found.scheduledAt,
        campaignId: found.campaignId ?? null,
      });
      setCampaigns(campaignsRes.campaigns ?? []);
    }
    load();
  }, [postId]);

  async function save() {
    if (!post) return;
    setSaving(true);
    await fetch(`/api/posts/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: post.text ?? "",
        platform: post.platform,
        status: post.status,
        scheduledAt: post.scheduledAt,
        campaignId: post.campaignId ?? undefined,
      }),
    });
    setSaving(false);
    setSavedAt(new Date());
  }

  if (!post) return <div className="text-sm text-gray-500">Loading…</div>;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <label className="text-sm">Platform
          <select
            className="mt-1 w-full rounded border px-2 py-1"
            value={post.platform}
            onChange={(e) => setPost({ ...post, platform: e.target.value })}
          >
            <option value="INSTAGRAM">Instagram</option>
            <option value="TWITTER">X (Twitter)</option>
            <option value="LINKEDIN">LinkedIn</option>
            <option value="FACEBOOK">Facebook</option>
          </select>
        </label>
        <label className="text-sm">Status
          <select
            className="mt-1 w-full rounded border px-2 py-1"
            value={post.status}
            onChange={(e) => setPost({ ...post, status: e.target.value })}
          >
            <option value="DRAFT">Draft</option>
            <option value="SCHEDULED">Scheduled</option>
            <option value="PUBLISHED">Published</option>
          </select>
        </label>
      </div>

      <label className="text-sm block">Scheduled at
        <input
          type="datetime-local"
          className="mt-1 w-full rounded border px-2 py-1"
          value={post.scheduledAt ? new Date(post.scheduledAt).toISOString().slice(0, 16) : ""}
          onChange={(e) => setPost({ ...post, scheduledAt: e.target.value ? new Date(e.target.value).toISOString() : null })}
        />
      </label>

      <label className="text-sm block">Campaign
        <select
          className="mt-1 w-full rounded border px-2 py-1"
          value={post.campaignId ?? ""}
          onChange={(e) => setPost({ ...post, campaignId: e.target.value || null })}
        >
          <option value="">None</option>
          {campaigns.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </label>

      <label className="text-sm block">Caption
        <textarea
          className="mt-1 w-full rounded border p-2"
          rows={8}
          value={post.text ?? ""}
          onChange={(e) => setPost({ ...post, text: e.target.value })}
        />
      </label>

      <div className="flex items-center gap-3">
        <button className="rounded bg-black px-4 py-2 text-white" onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save"}
        </button>
        {savedAt && <div className="text-sm text-gray-500">Saved {savedAt.toLocaleTimeString()}</div>}
      </div>
    </div>
  );
}

