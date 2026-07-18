"use client";

import { useEffect, useRef, useState } from "react";

const LOGS: [string, string][] = [
  ["info", "Initializing pipeline for kotak-mobile-banking"],
  ["info", "terraform plan — 3 resources to add, 0 to destroy"],
  ["ok", "terraform apply complete — EKS cluster ready"],
  ["info", "helm upgrade --install mobile-banking-api ./chart"],
  ["ok", "Helm release deployed — revision 14"],
  ["info", "Running SonarCloud scan..."],
  ["ok", "Quality gate passed — 0 blocker issues"],
  ["info", "Checkmarx SAST scan in progress..."],
  ["ok", "No high-severity vulnerabilities found"],
  ["info", "Pushing image to Amazon ECR"],
  ["ok", "Image promoted: registry/mobile-banking:1.14.2"],
  ["info", "Istio sidecar injection — mTLS STRICT mode"],
  ["ok", "IRSA verified — pod access to Secrets Manager"],
  ["warn", "Kong rate-limit threshold nearing 80% on /v1/accounts"],
  ["info", "Fluent Bit shipping logs to Kibana"],
  ["ok", "Health checks green across 6 pods"],
  ["info", "DR drill: switching traffic Mumbai to Hyderabad"],
  ["ok", "Failover complete — 0 downtime"],
  ["ok", "Deployment successful"],
];

function timestamp() {
  return new Date().toTimeString().split(" ")[0];
}

type LogLine = { id: number; level: string; msg: string; ts: string };

export default function LogConsole() {
  const [lines, setLines] = useState<LogLine[]>([]);
  const idx = useRef(0);
  const uid = useRef(0);

  useEffect(() => {
    const push = () => {
      const [level, msg] = LOGS[idx.current % LOGS.length];
      idx.current += 1;
      uid.current += 1;
      setLines((prev) => {
        const next = [...prev, { id: uid.current, level, msg, ts: timestamp() }];
        return next.length > 9 ? next.slice(next.length - 9) : next;
      });
    };
    push();
    const t = setInterval(push, 1500);
    return () => clearInterval(t);
  }, []);

  const colors: Record<string, string> = {
    ok: "text-emerald-400",
    warn: "text-accent",
    info: "text-sky-400",
  };
  const tags: Record<string, string> = { ok: "OK  ", warn: "WARN", info: "INFO" };

  return (
    <section id="console" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Live from the terminal
        </p>
        <h2 className="mb-10 text-3xl font-black sm:text-4xl">
          What a deploy actually looks like
        </h2>
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0A0F1C] shadow-2xl shadow-slate-950/50">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <span className="font-mono text-[11px] text-white/40">
              mandar@kotak-eks — deploy.sh
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-white/40">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              live
            </span>
          </div>
          <div className="h-64 space-y-2.5 overflow-hidden px-6 py-5 font-mono text-[12.5px] leading-relaxed">
            {lines.map((l) => (
              <div key={l.id} className="whitespace-nowrap">
                <span className="text-white/30">[{l.ts}]</span>{" "}
                <span className={`${colors[l.level]} font-semibold`}>
                  {tags[l.level]}
                </span>{" "}
                <span className="text-white/70">{l.msg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
