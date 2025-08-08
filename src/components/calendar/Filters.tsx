"use client";
import { useEffect, useState } from "react";

type Filters = {
  platform?: string;
  campaignId?: string;
  userId?: string;
};

type Props = {
  value: Filters;
  onChange: (next: Filters) => void;
};

export function Filters({ value, onChange }: Props) {
  const [campaigns, setCampaigns] = useState<Array<{ id: string; name: string }>>([]);
  const [users, setUsers] = useState<Array<{ id: string; name: string | null; email: string | null }>>([]);

  useEffect(() => {
    fetch("/api/campaigns").then((r) => r.json()).then((d) => setCampaigns(d.campaigns ?? []));
    fetch("/api/team-members").then((r) => r.json()).then((d) => setUsers(d.users ?? []));
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={value.platform ?? ""}
        onChange={(e) => onChange({ ...value, platform: e.target.value || undefined })}
        className="border rounded px-2 py-1"
      >
        <option value="">All Platforms</option>
        <option value="INSTAGRAM">Instagram</option>
        <option value="TWITTER">X (Twitter)</option>
        <option value="LINKEDIN">LinkedIn</option>
        <option value="FACEBOOK">Facebook</option>
      </select>

      <select
        value={value.campaignId ?? ""}
        onChange={(e) => onChange({ ...value, campaignId: e.target.value || undefined })}
        className="border rounded px-2 py-1"
      >
        <option value="">All Campaigns</option>
        {campaigns.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <select
        value={value.userId ?? ""}
        onChange={(e) => onChange({ ...value, userId: e.target.value || undefined })}
        className="border rounded px-2 py-1"
      >
        <option value="">All Members</option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>{u.name ?? u.email ?? "Member"}</option>
        ))}
      </select>
    </div>
  );
}

