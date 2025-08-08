"use client";
import { useState } from "react";

export default function AIPage() {
  return (
    <main className="p-6 space-y-10">
      <h1 className="text-2xl font-semibold">AI Assistance</h1>
      <IdeasSection />
      <CaptionSection />
      <HashtagSection />
      <ImageIdeasSection />
    </main>
  );
}

function IdeasSection() {
  const [platform, setPlatform] = useState("INSTAGRAM");
  const [industry, setIndustry] = useState("");
  const [campaignName, setCampaignName] = useState("");
  const [tone, setTone] = useState("friendly");
  const [numIdeas, setNumIdeas] = useState(10);
  const [ideas, setIdeas] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    const qs = new URLSearchParams({ platform, industry, campaignName, tone, numIdeas: String(numIdeas) });
    const res = await fetch(`/api/ai/ideas?${qs.toString()}`);
    const data = await res.json();
    setIdeas(data.ideas ?? []);
    setLoading(false);
  }

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-medium">Post Ideas</h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
        <select className="border rounded px-2 py-1" value={platform} onChange={(e) => setPlatform(e.target.value)}>
          <option value="INSTAGRAM">Instagram</option>
          <option value="TWITTER">X (Twitter)</option>
          <option value="LINKEDIN">LinkedIn</option>
          <option value="FACEBOOK">Facebook</option>
        </select>
        <input className="border rounded px-2 py-1" placeholder="Industry" value={industry} onChange={(e) => setIndustry(e.target.value)} />
        <input className="border rounded px-2 py-1" placeholder="Campaign (optional)" value={campaignName} onChange={(e) => setCampaignName(e.target.value)} />
        <input className="border rounded px-2 py-1" placeholder="Tone (e.g. friendly)" value={tone} onChange={(e) => setTone(e.target.value)} />
        <input className="border rounded px-2 py-1" type="number" min={1} max={20} value={numIdeas} onChange={(e) => setNumIdeas(Number(e.target.value))} />
      </div>
      <button className="border rounded px-3 py-1" onClick={generate} disabled={loading}>{loading ? "Generating..." : "Generate"}</button>
      <ul className="list-disc pl-6">
        {ideas.map((idea, i) => (
          <li key={i}>{idea}</li>
        ))}
      </ul>
    </section>
  );
}

function CaptionSection() {
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("INSTAGRAM");
  const [tone, setTone] = useState("friendly");
  const [length, setLength] = useState("short");
  const [includeEmojis, setIncludeEmojis] = useState(true);
  const [link, setLink] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    const res = await fetch(`/api/ai/caption`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, platform, tone, length, includeEmojis, link: link || undefined }),
    });
    const data = await res.json();
    setResults(data.suggestions ?? []);
    setLoading(false);
  }

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-medium">Caption Suggestions</h2>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-2">
        <input className="border rounded px-2 py-1 md:col-span-2" placeholder="What is the post about?" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
        <select className="border rounded px-2 py-1" value={platform} onChange={(e) => setPlatform(e.target.value)}>
          <option value="INSTAGRAM">Instagram</option>
          <option value="TWITTER">X (Twitter)</option>
          <option value="LINKEDIN">LinkedIn</option>
          <option value="FACEBOOK">Facebook</option>
        </select>
        <input className="border rounded px-2 py-1" placeholder="Tone" value={tone} onChange={(e) => setTone(e.target.value)} />
        <select className="border rounded px-2 py-1" value={length} onChange={(e) => setLength(e.target.value)}>
          <option value="short">Short</option>
          <option value="medium">Medium</option>
          <option value="long">Long</option>
        </select>
        <input className="border rounded px-2 py-1" placeholder="Link (optional)" value={link} onChange={(e) => setLink(e.target.value)} />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={includeEmojis} onChange={(e) => setIncludeEmojis(e.target.checked)} /> Emojis</label>
      </div>
      <button className="border rounded px-3 py-1" onClick={generate} disabled={loading}>{loading ? "Generating..." : "Generate"}</button>
      <ul className="list-disc pl-6">
        {results.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </section>
  );
}

function HashtagSection() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("INSTAGRAM");
  const [numTags, setNumTags] = useState(10);
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    const res = await fetch(`/api/ai/hashtags`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, platform, numTags }),
    });
    const data = await res.json();
    setTags(data.hashtags ?? []);
    setLoading(false);
  }

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-medium">Hashtags</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
        <input className="border rounded px-2 py-1" placeholder="Topic" value={topic} onChange={(e) => setTopic(e.target.value)} />
        <select className="border rounded px-2 py-1" value={platform} onChange={(e) => setPlatform(e.target.value)}>
          <option value="INSTAGRAM">Instagram</option>
          <option value="TWITTER">X (Twitter)</option>
          <option value="LINKEDIN">LinkedIn</option>
          <option value="FACEBOOK">Facebook</option>
        </select>
        <input className="border rounded px-2 py-1" type="number" min={1} max={30} value={numTags} onChange={(e) => setNumTags(Number(e.target.value))} />
      </div>
      <button className="border rounded px-3 py-1" onClick={generate} disabled={loading}>{loading ? "Generating..." : "Generate"}</button>
      <div className="flex flex-wrap gap-2">
        {tags.map((t, i) => (
          <span key={i} className="text-sm bg-gray-100 rounded px-2 py-1">{t}</span>
        ))}
      </div>
    </section>
  );
}

function ImageIdeasSection() {
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState("modern");
  const [platform, setPlatform] = useState("INSTAGRAM");
  const [ideas, setIdeas] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    const res = await fetch(`/api/ai/image-ideas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, style, platform }),
    });
    const data = await res.json();
    setIdeas(data.ideas ?? []);
    setLoading(false);
  }

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-medium">Image Ideas</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <input className="border rounded px-2 py-1" placeholder="Topic" value={topic} onChange={(e) => setTopic(e.target.value)} />
        <input className="border rounded px-2 py-1" placeholder="Style (e.g. minimal, bold)" value={style} onChange={(e) => setStyle(e.target.value)} />
        <select className="border rounded px-2 py-1" value={platform} onChange={(e) => setPlatform(e.target.value)}>
          <option value="INSTAGRAM">Instagram</option>
          <option value="TWITTER">X (Twitter)</option>
          <option value="LINKEDIN">LinkedIn</option>
          <option value="FACEBOOK">Facebook</option>
        </select>
      </div>
      <button className="border rounded px-3 py-1" onClick={generate} disabled={loading}>{loading ? "Generating..." : "Generate"}</button>
      <ul className="list-disc pl-6">
        {ideas.map((idea, i) => (
          <li key={i}>{idea}</li>
        ))}
      </ul>
    </section>
  );
}

