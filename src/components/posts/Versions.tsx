"use client";
import { useEffect, useState } from "react";

type Version = {
  id: string;
  text: string | null;
  mediaUrls: string[];
  createdAt: string;
  editor: { id: string; name: string | null; email: string | null } | null;
};

export function Versions({ postId }: { postId: string }) {
  const [versions, setVersions] = useState<Version[]>([]);

  useEffect(() => {
    fetch(`/api/posts/${postId}/versions`).then((r) => r.json()).then((d) => setVersions(d.versions ?? []));
  }, [postId]);

  return (
    <div className="space-y-3">
      <div className="font-medium">Version history</div>
      <div className="space-y-2">
        {versions.map((v) => (
          <div key={v.id} className="rounded border bg-white p-3">
            <div className="text-xs text-gray-500">
              {new Date(v.createdAt).toLocaleString()} · {v.editor?.name ?? v.editor?.email ?? "Unknown"}
            </div>
            {v.text && <div className="mt-1 text-sm text-gray-700 line-clamp-3 whitespace-pre-line">{v.text}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

