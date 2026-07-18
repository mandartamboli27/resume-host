"use client";

import { useState } from "react";

export default function TechIcon({
  name,
  slug,
}: {
  name: string;
  slug?: string;
}) {
  const [failed, setFailed] = useState(false);
  // No color param = official brand color, so each logo reads correctly
  const src = slug ? `https://cdn.simpleicons.org/${slug}` : undefined;

  if (!src || failed) {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xs font-black text-slate-900 shadow-lg shadow-slate-950/40 ring-1 ring-slate-950/5">
        {name.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-2.5 shadow-lg shadow-slate-950/40 ring-1 ring-slate-950/5 transition-transform duration-200 group-hover:scale-105">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={name}
        className="h-full w-full object-contain"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
