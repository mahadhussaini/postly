"use client";
export default function LogosMarquee() {
  const logos = ["Acme", "Globex", "Umbrella", "Initech", "Hooli", "Soylent", "Stark", "Wayne"];
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />
      <div className="marquee flex gap-10 whitespace-nowrap will-change-transform">
        {[...logos, ...logos].map((name, i) => (
          <div key={i} className="flex items-center gap-2 text-gray-500">
            <span className="inline-block h-4 w-4 rounded bg-gray-200" />
            <span className="text-sm">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

