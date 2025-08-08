"use client";
import { useEffect, useState } from "react";

type Comment = {
  id: string;
  body: string;
  createdAt: string;
  author: { id: string; name: string | null; email: string | null };
};

export function Comments({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    const res = await fetch(`/api/posts/${postId}/comments`);
    const data = await res.json();
    setComments(data.comments ?? []);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId]);

  async function submit() {
    if (!body.trim()) return;
    setSubmitting(true);
    await fetch(`/api/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body }),
    });
    setBody("");
    setSubmitting(false);
    load();
  }

  return (
    <div className="space-y-3">
      <div className="font-medium">Comments</div>
      <div className="space-y-3">
        {comments.map((c) => (
          <div key={c.id} className="rounded border bg-white p-3">
            <div className="text-sm">
              <span className="font-medium">{c.author.name ?? c.author.email ?? "User"}</span>
              <span className="ml-2 text-gray-500 text-xs">{new Date(c.createdAt).toLocaleString()}</span>
            </div>
            <div className="mt-1 text-sm text-gray-700 whitespace-pre-line">{c.body}</div>
          </div>
        ))}
      </div>
      <div className="space-y-2">
        <textarea
          className="w-full rounded border p-2"
          rows={3}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Leave feedback…"
        />
        <div>
          <button className="rounded border px-3 py-1" onClick={submit} disabled={submitting}>
            {submitting ? "Sending…" : "Comment"}
          </button>
        </div>
      </div>
    </div>
  );
}

