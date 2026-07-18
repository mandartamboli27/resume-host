"use client";

import { useState } from "react";

export default function CompanyLogo({
  name,
  domain,
}: {
  name: string;
  domain?: string;
}) {
  const sources = domain
    ? [
        `https://logo.clearbit.com/${domain}?size=256`,
        `https://www.google.com/s2/favicons?sz=256&domain=${domain}`,
      ]
    : [];

  const [sourceIndex, setSourceIndex] = useState(0);
  const exhausted = sourceIndex >= sources.length;

  const initials = name
    .split(" ")
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  if (exhausted) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-black text-slate-900 shadow-lg shadow-slate-950/40 ring-1 ring-slate-950/5">
        {initials}
      </div>
    );
  }

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-2 shadow-lg shadow-slate-950/40 ring-1 ring-slate-950/5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={sources[sourceIndex]}
        src={sources[sourceIndex]}
        alt={`${name} logo`}
        className="h-full w-full object-contain"
        referrerPolicy="no-referrer"
        onError={() => setSourceIndex((i) => i + 1)}
      />
    </div>
  );
}

