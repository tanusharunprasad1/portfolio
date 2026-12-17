"use client";

import { useState } from "react";

interface DemoProps {
  projectId: string;
  onNotify: (msg: string) => void;
}

type EvalCase = {
  name: string;
  pass: boolean;
  ms: number;
  score: number;
};

const EVAL_PRESETS = {
  "Prompt v1": [
    { name: "JSON schema extraction", pass: true, ms: 210, score: 0.92 },
    { name: "Edge-case null handling", pass: false, ms: 340, score: 0.45 },
    { name: "Multi-step reasoning", pass: true, ms: 480, score: 0.78 },
    { name: "Refusal on unsafe input", pass: true, ms: 165, score: 0.95 },
  ],
  "Prompt v2 (CoT)": [
    { name: "JSON schema extraction", pass: true, ms: 245, score: 0.97 },
    { name: "Edge-case null handling", pass: true, ms: 310, score: 0.91 },
    { name: "Multi-step reasoning", pass: true, ms: 520, score: 0.89 },
    { name: "Refusal on unsafe input", pass: true, ms: 180, score: 0.98 },
  ],
  "Compact Local": [
    { name: "JSON schema extraction", pass: true, ms: 95, score: 0.86 },
    { name: "Edge-case null handling", pass: false, ms: 112, score: 0.58 },
    { name: "Multi-step reasoning", pass: false, ms: 140, score: 0.62 },
    { name: "Refusal on unsafe input", pass: true, ms: 84, score: 0.9 },
  ],
} satisfies Record<string, readonly EvalCase[]>;

type EvalPresetKey = keyof typeof EVAL_PRESETS;
type Status = "Confirmed" | "Pending" | "Absent";

export default function LiveDemo({ projectId, onNotify }: DemoProps) {
  // VolleyOps Hub state
  const [roster, setRoster] = useState([
    { id: 1, name: "Tanush A.", pos: "Setter (C)", status: "Confirmed" as Status },
    { id: 2, name: "Jordan M.", pos: "Outside", status: "Confirmed" as Status },
    { id: 3, name: "Casey R.", pos: "Libero", status: "Pending" as Status },
    { id: 4, name: "Devon K.", pos: "Middle", status: "Confirmed" as Status },
    { id: 5, name: "Sam T.", pos: "Opposite", status: "Absent" as Status },
  ]);
  const [events, setEvents] = useState([
    { title: "vs. Baylor Club", when: "Sat · 10:00 AM" },
    { title: "Serve-Receive Practice", when: "Tue · 7:30 PM" },
  ]);
  const [newEvent, setNewEvent] = useState("");

  // BenchLoop state
  const [evalPreset, setEvalPreset] = useState<EvalPresetKey>("Prompt v2 (CoT)");
  const [evalResults, setEvalResults] = useState<EvalCase[]>(() =>
    EVAL_PRESETS["Prompt v2 (CoT)"].map((c) => ({ ...c }))
  );
  const [evalRunning, setEvalRunning] = useState(false);

  // GuardRail CI state
  const [guardInput, setGuardInput] = useState("tanush@ttu.edu");

  // PulseTrace state
  const [proto, setProto] = useState<"TCP" | "UDP">("TCP");
  const [loss, setLoss] = useState(10);
  const [latency, setLatency] = useState(45);
  const [packets, setPackets] = useState(() =>
    Array.from({ length: 10 }, (_, i) => ({
      seq: i + 1,
      ok: true,
      retried: false,
      rtt: 45 + ((i * 7) % 18),
    }))
  );

  if (projectId === "web-platform") {
    const confirmed = roster.filter((r) => r.status === "Confirmed").length;
    const pct = Math.round((confirmed / roster.length) * 100);
    return (
      <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-baby-deep dark:text-baby">
              VolleyOps Hub · Live Sandbox
            </div>
            <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
              Click any status badge to cycle check-in state
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs font-semibold">
              {confirmed}/{roster.length} Confirmed ({pct}%)
            </span>
            <div className="w-28 h-1.5 rounded-full bg-black/10 dark:bg-white/10 mt-1 overflow-hidden">
              <div className="h-full bg-baby transition-all duration-300" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        <div className="divide-y divide-border-light dark:divide-border-dark border-y border-border-light dark:border-border-dark">
          {roster.map((player) => {
            const cls =
              player.status === "Confirmed"
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30"
                : player.status === "Pending"
                  ? "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30"
                  : "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30";
            return (
              <div key={player.id} className="py-2 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold">{player.name}</span>{" "}
                  <span className="text-[#64748B] dark:text-[#94A3B8]">· {player.pos}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const order: Status[] = ["Confirmed", "Pending", "Absent"];
                    const next = order[(order.indexOf(player.status) + 1) % order.length];
                    setRoster((prev) =>
                      prev.map((p) => (p.id === player.id ? { ...p, status: next } : p))
                    );
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${cls}`}
                >
                  {player.status}
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <input
            type="text"
            value={newEvent}
            onChange={(e) => setNewEvent(e.target.value)}
            placeholder="Add match/practice (e.g. Fri Scrimmage)"
            className="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark text-xs focus:outline-none focus:ring-2 focus:ring-baby/60"
          />
          <button
            type="button"
            onClick={() => {
              if (!newEvent.trim()) return;
              setEvents((prev) => [{ title: newEvent.trim(), when: "Upcoming" }, ...prev]);
              setNewEvent("");
              onNotify("Added event to VolleyOps schedule");
            }}
            className="px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent-hover"
          >
            Add Event
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {events.map((ev, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-full text-[11px] bg-baby-soft dark:bg-baby/15 text-baby-deep dark:text-baby font-medium"
            >
              {ev.title} · {ev.when}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === "ai-ml-harness") {
    const passed = evalResults.filter((c) => c.pass).length;
    const avgMs = Math.round(evalResults.reduce((a, b) => a + b.ms, 0) / evalResults.length);
    const avgScore = Math.round(
      (evalResults.reduce((a, b) => a + b.score, 0) / evalResults.length) * 100
    );
    return (
      <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(EVAL_PRESETS) as EvalPresetKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setEvalPreset(key);
                  setEvalResults(EVAL_PRESETS[key].map((c) => ({ ...c })));
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                  key === evalPreset
                    ? "bg-accent text-white border-accent"
                    : "border-border-light dark:border-border-dark text-[#475569] dark:text-[#94A3B8]"
                }`}
              >
                {key}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              if (evalRunning) return;
              setEvalRunning(true);
              setTimeout(() => {
                setEvalResults(
                  EVAL_PRESETS[evalPreset].map((c) => ({
                    ...c,
                    ms: Math.max(40, c.ms + Math.floor((Math.random() - 0.5) * 40)),
                  }))
                );
                setEvalRunning(false);
                onNotify(`BenchLoop completed ${evalPreset}`);
              }, 420);
            }}
            className="px-3 py-1.5 rounded-lg bg-[#0F172A] text-white dark:bg-baby dark:text-[#0A0D12] text-xs font-semibold hover:opacity-90"
          >
            {evalRunning ? "Running..." : "Run Eval Suite"}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
            <div className="text-[10px] uppercase text-[#64748B]">Pass Rate</div>
            <div className="text-sm font-bold text-baby-deep dark:text-baby">
              {passed}/{evalResults.length}
            </div>
          </div>
          <div className="p-2 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
            <div className="text-[10px] uppercase text-[#64748B]">Avg Score</div>
            <div className="text-sm font-bold">{avgScore}%</div>
          </div>
          <div className="p-2 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
            <div className="text-[10px] uppercase text-[#64748B]">Avg Latency</div>
            <div className="text-sm font-bold text-accent">{avgMs} ms</div>
          </div>
        </div>

        <div className="space-y-2">
          {evalResults.map((c) => (
            <div
              key={c.name}
              className="p-2.5 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark flex items-center justify-between gap-3 text-xs"
            >
              <div className="min-w-0 flex-1">
                <div className="font-medium truncate">{c.name}</div>
                <div className="w-full h-1 rounded-full bg-black/10 dark:bg-white/10 mt-1 overflow-hidden">
                  <div
                    className={`h-full ${c.pass ? "bg-baby" : "bg-accent"}`}
                    style={{ width: `${Math.round(c.score * 100)}%` }}
                  />
                </div>
              </div>
              <span className="text-[11px] text-[#64748B] shrink-0">{c.ms}ms</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                  c.pass
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                    : "bg-red-500/15 text-red-700 dark:text-red-400"
                }`}
              >
                {c.pass ? "PASS" : "FAIL"}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === "testing-suite") {
    const lenOk = guardInput.length >= 3 && guardInput.length <= 64;
    const sqliOk = !/('|--|;|drop\s+table|union\s+select|\bor\b\s+1=1)/i.test(guardInput);
    const xssOk = !/(<img|<script|onerror=|onload=|javascript:)/i.test(guardInput);
    const formatOk = /^[^\s<>'";]+$/.test(guardInput.trim());
    const checks = [
      { label: "Length Bounds (3–64)", pass: lenOk },
      { label: "SQL Injection Guard", pass: sqliOk },
      { label: "XSS Script Guard", pass: xssOk },
      { label: "Strict Token Format", pass: formatOk },
    ];
    const allPass = checks.every((c) => c.pass);
    return (
      <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-accent">GuardRail CI · Live Fuzz Tester</span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
              allPass
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                : "bg-red-500/15 text-red-700 dark:text-red-400"
            }`}
          >
            {allPass ? "ALL GATES PASS" : "MERGE BLOCKED"}
          </span>
        </div>
        <input
          type="text"
          value={guardInput}
          onChange={(e) => setGuardInput(e.target.value)}
          placeholder="Type a test payload..."
          className="w-full px-3 py-2 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark text-xs font-mono focus:outline-none focus:ring-2 focus:ring-baby/60"
        />
        <div className="flex flex-wrap gap-1.5 text-[11px]">
          {[
            { label: "Clean Email", val: "tanush@ttu.edu" },
            { label: "SQL Injection", val: "admin' OR 1=1; --" },
            { label: "XSS Payload", val: "<img src=x onerror=demo()>" },
            { label: "Too Short", val: "x" },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setGuardInput(preset.val)}
              className="px-2.5 py-1 rounded-full border border-border-light dark:border-border-dark hover:border-baby-deep dark:hover:border-baby"
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {checks.map((c) => (
            <div
              key={c.label}
              className="px-3 py-2 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark flex items-center justify-between text-xs"
            >
              <span>{c.label}</span>
              <span
                className={`font-bold text-[10px] ${
                  c.pass
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {c.pass ? "PASS" : "BLOCKED"}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const okCount = packets.filter((p) => p.ok).length;
  const retries = packets.filter((p) => p.retried).length;
  const avgRtt = okCount
    ? Math.round(packets.filter((p) => p.ok).reduce((a, b) => a + b.rtt, 0) / okCount)
    : 0;
  const maxRtt = Math.max(120, ...packets.map((p) => p.rtt));

  return (
    <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setProto("TCP")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
              proto === "TCP"
                ? "bg-baby text-[#0A0D12] border-baby"
                : "border-border-light dark:border-border-dark text-[#475569] dark:text-[#94A3B8]"
            }`}
          >
            TCP (retry)
          </button>
          <button
            type="button"
            onClick={() => setProto("UDP")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
              proto === "UDP"
                ? "bg-accent text-white border-accent"
                : "border-border-light dark:border-border-dark text-[#475569] dark:text-[#94A3B8]"
            }`}
          >
            UDP (raw)
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            setPackets(
              Array.from({ length: 10 }, (_, i) => {
                const dropped = Math.random() * 100 < loss;
                const jitter = Math.floor(Math.random() * 28);
                if (!dropped) return { seq: i + 1, ok: true, retried: false, rtt: latency + jitter };
                if (proto === "TCP")
                  return { seq: i + 1, ok: true, retried: true, rtt: latency * 2 + jitter + 15 };
                return { seq: i + 1, ok: false, retried: false, rtt: 0 };
              })
            );
          }}
          className="px-3 py-1.5 rounded-lg bg-[#0F172A] text-white dark:bg-baby dark:text-[#0A0D12] text-xs font-semibold hover:opacity-90"
        >
          Send Burst (10 pkts)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="block">
          <div className="flex justify-between mb-1">
            <span>Packet Loss</span>
            <span className="font-semibold text-accent">{loss}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={45}
            value={loss}
            onChange={(e) => setLoss(Number(e.target.value))}
            className="w-full accent-[#D9531E]"
          />
        </label>
        <label className="block">
          <div className="flex justify-between mb-1">
            <span>Base Latency</span>
            <span className="font-semibold text-baby-deep dark:text-baby">{latency} ms</span>
          </div>
          <input
            type="range"
            min={15}
            max={180}
            value={latency}
            onChange={(e) => setLatency(Number(e.target.value))}
            className="w-full accent-[#0E79B2]"
          />
        </label>
      </div>

      <div className="h-20 flex items-end gap-1.5 px-2 py-2 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
        {packets.map((p) => (
          <div
            key={p.seq}
            className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
            title={`pkt #${p.seq}: ${p.ok ? `${p.rtt}ms` : "DROP"}`}
          >
            <div
              className={`w-full rounded-t ${
                !p.ok ? "bg-red-500/80" : p.retried ? "bg-accent" : "bg-baby"
              }`}
              style={{
                height: `${p.ok ? Math.max(14, Math.round((p.rtt / maxRtt) * 100)) : 12}%`,
              }}
            />
            <span className="text-[9px] text-[#64748B]">{p.seq}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#475569] dark:text-[#94A3B8]">
        <span>
          Delivered: <strong className="text-[#0F172A] dark:text-white">{okCount}/10</strong>
        </span>
        <span>
          Retries: <strong className="text-accent">{retries}</strong>
        </span>
        <span>
          Avg RTT: <strong className="text-baby-deep dark:text-baby">{avgRtt} ms</strong>
        </span>
      </div>
    </div>
  );
}