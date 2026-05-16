"use client";

import { Fragment, useState } from "react";
import {
  BarChart2,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Check,
  Menu,
  X,
  LayoutDashboard,
  DollarSign,
  Users,
  Filter,
  FileText,
  Plug,
  Settings,
  Bell,
  RefreshCw,
} from "lucide-react";

// ─── Chart helpers ────────────────────────────────────────────────

type Pt = [number, number];

function smoothPath(pts: Pt[]): string {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i - 1], c = pts[i];
    const dx = (c[0] - p[0]) / 3;
    d += ` C${p[0] + dx},${p[1]} ${c[0] - dx},${c[1]} ${c[0]},${c[1]}`;
  }
  return d;
}

function smoothArea(pts: Pt[], bottom: number): string {
  return `${smoothPath(pts)} L${pts[pts.length - 1][0]},${bottom} L${pts[0][0]},${bottom} Z`;
}

// ─── Dashboard data ───────────────────────────────────────────────

const CHART_REV: Pt[] = [
  [35, 88], [105, 78], [175, 83], [245, 65],
  [315, 71], [375, 52], [435, 38], [490, 28],
];
const CHART_PREV: Pt[] = [
  [35, 92], [105, 84], [175, 89], [245, 73],
  [315, 79], [375, 62], [435, 51], [490, 43],
];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];

const METRICS = [
  { label: "Total Revenue",  value: "$2.4M",  change: "+18.2%",  up: true,  spark: [[0,17],[10,14],[20,15],[30,11],[40,13],[50,8],[60,4]] as Pt[] },
  { label: "Active Users",   value: "48,291", change: "+12.4%",  up: true,  spark: [[0,16],[10,15],[20,14],[30,13],[40,11],[50,9],[60,5]] as Pt[] },
  { label: "Conversion",     value: "3.8%",   change: "+0.4 pts",up: true,  spark: [[0,14],[10,13],[20,12],[30,11],[40,12],[50,10],[60,9]] as Pt[] },
  { label: "Avg. Session",   value: "4m 32s", change: "−2.1%",   up: false, spark: [[0,8],[10,9],[20,10],[30,11],[40,12],[50,14],[60,16]] as Pt[] },
];

const SIDEBAR_ITEMS = [
  { label: "Overview",     Icon: LayoutDashboard, active: true  },
  { label: "Revenue",      Icon: DollarSign,      active: false },
  { label: "Users",        Icon: Users,           active: false },
  { label: "Funnels",      Icon: Filter,          active: false },
  { label: "Reports",      Icon: FileText,        active: false },
  { label: "Integrations", Icon: Plug,            active: false },
];

const SOURCES = [
  { label: "Organic Search", count: "18,432", pct: 72, clr: "#6366f1" },
  { label: "Direct",         count: "9,210",  pct: 45, clr: "#8b5cf6" },
  { label: "Paid Social",    count: "6,847",  pct: 35, clr: "#10b981" },
  { label: "Email",          count: "3,201",  pct: 18, clr: "#f59e0b" },
];

const EVENTS = [
  { user: "alex@clearline.io",  event: "Upgraded to Pro",  amount: "+$80",  ok: true,  ago: "2m ago"  },
  { user: "sam@nordvik.com",    event: "New subscription", amount: "+$49",  ok: true,  ago: "8m ago"  },
  { user: "j.reeves@pulse.io",  event: "Payment failed",   amount: "$129",  ok: false, ago: "14m ago" },
  { user: "priya@arco.systems", event: "New subscription", amount: "+$129", ok: true,  ago: "21m ago" },
];

// ─── Fake dashboard ───────────────────────────────────────────────

function FakeDashboard() {
  return (
    <div
      className="flex overflow-hidden select-none"
      style={{ background: "#0b0b13", height: "460px", fontFamily: "Inter, system-ui, sans-serif" }}
    >
      {/* Sidebar */}
      <aside
        className="hidden sm:flex w-44 flex-shrink-0 flex-col py-3"
        style={{ background: "#08080e", borderRight: "1px solid rgba(255,255,255,0.05)" }}
      >
        <div className="mb-5 flex items-center gap-2 px-3">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-500">
            <BarChart2 className="h-3.5 w-3.5 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-[11px] font-bold tracking-tight text-white">dataflow</span>
        </div>
        <div className="flex-1 space-y-px px-2">
          {SIDEBAR_ITEMS.map(({ label, Icon, active }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-md px-2.5 py-[5px] text-[10px] font-medium"
              style={{
                background: active ? "rgba(99,102,241,0.12)" : "transparent",
                color:      active ? "#a5b4fc" : "#52525b",
                borderLeft: active ? "2px solid #6366f1" : "2px solid transparent",
              }}
            >
              <Icon
                className="h-3 w-3 flex-shrink-0"
                style={{ color: active ? "#a5b4fc" : "#3f3f46" }}
                strokeWidth={active ? 2 : 1.5}
              />
              {label}
            </div>
          ))}
        </div>
        <div className="mx-3 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <div className="mt-3 flex items-center gap-2 rounded-md px-2.5 py-[5px] text-[10px] text-zinc-700">
            <Settings className="h-3 w-3" strokeWidth={1.5} />
            Settings
          </div>
        </div>
        <div className="mx-3 mt-2 border-t pt-3" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <div className="flex items-center gap-2 px-1">
            <div
              className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white"
              style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}
            >S</div>
            <div className="min-w-0">
              <p className="truncate text-[9px] font-semibold text-zinc-300">Sarah K.</p>
              <p className="text-[8px] text-zinc-600">Growth · Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main panel */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div
          className="flex flex-shrink-0 items-center justify-between px-4 py-2"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", background: "rgba(8,8,14,0.7)" }}
        >
          <div className="flex items-center gap-1.5 text-[10px]">
            <span className="text-zinc-600">Analytics</span>
            <span className="text-zinc-700">/</span>
            <span className="font-semibold text-white">Overview</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div
              className="flex items-center gap-1 rounded px-2 py-0.5 text-[9px] text-zinc-500"
              style={{ border: "1px solid rgba(255,255,255,0.07)" }}
            >
              Aug 1–31, 2025 <span className="ml-0.5 text-zinc-700">▾</span>
            </div>
            <div
              className="flex h-5 w-5 items-center justify-center rounded"
              style={{ border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <Bell className="h-2.5 w-2.5 text-zinc-600" strokeWidth={1.5} />
            </div>
            <div
              className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[7px] font-bold text-white"
              style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}
            >S</div>
          </div>
        </div>

        <div className="flex-1 overflow-hidden space-y-2 p-3">
          {/* Metric cards */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded-xl p-3"
                style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.055)" }}
              >
                <p className="mb-1.5 text-[7px] font-semibold uppercase tracking-widest text-zinc-600">{m.label}</p>
                <p className="mb-1.5 text-[15px] font-bold leading-none text-white">{m.value}</p>
                <div className="flex items-end justify-between">
                  <div className="flex items-center gap-0.5">
                    {m.up
                      ? <ArrowUpRight className="h-2.5 w-2.5 text-emerald-400" />
                      : <ArrowDownRight className="h-2.5 w-2.5 text-rose-400" />}
                    <span className={`text-[8px] font-semibold ${m.up ? "text-emerald-400" : "text-rose-400"}`}>{m.change}</span>
                  </div>
                  <svg viewBox="0 0 60 20" className="h-4 w-12">
                    <polyline
                      points={m.spark.map(([x, y]) => `${x},${y}`).join(" ")}
                      fill="none" stroke={m.up ? "#6366f1" : "#f43f5e"}
                      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div
            className="rounded-xl p-3"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.055)" }}
          >
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <p className="text-[10px] font-semibold text-zinc-200">Revenue over time</p>
                <span className="flex items-center gap-1 text-[8px] text-zinc-600">
                  <span className="inline-block h-px w-3 rounded-full bg-indigo-500" /> Current
                </span>
                <span className="flex items-center gap-1 text-[8px] text-zinc-600">
                  <span className="inline-block h-px w-3 bg-zinc-600" /> Prior
                </span>
              </div>
              <div className="flex items-center gap-1">
                <div className="rounded px-1.5 py-0.5 text-[8px] text-zinc-500" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>Monthly ▾</div>
                <div className="flex h-5 w-5 items-center justify-center rounded" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                  <RefreshCw className="h-2.5 w-2.5 text-zinc-600" strokeWidth={1.5} />
                </div>
              </div>
            </div>
            <div className="relative">
              <svg viewBox="0 0 500 112" className="w-full" style={{ height: "96px" }} preserveAspectRatio="none">
                <defs>
                  <linearGradient id="df-area2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {["$3M","$2M","$1M","$0"].map((label, i) => (
                  <text key={label} x="2" y={[13,46,79,110][i]} fontSize="6.5" fill="rgba(255,255,255,0.18)" dominantBaseline="middle">{label}</text>
                ))}
                {[10,43,76,108].map((y) => (
                  <line key={y} x1="32" y1={y} x2="500" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="3,3" />
                ))}
                {[105,175,245,315,375,435].map((x) => (
                  <line key={x} x1={x} y1="5" x2={x} y2="108" stroke="rgba(255,255,255,0.025)" strokeWidth="1" />
                ))}
                <path d={smoothArea(CHART_PREV, 108)} fill="rgba(255,255,255,0.015)" />
                <path d={smoothPath(CHART_PREV)} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="3,2" strokeLinecap="round" />
                <path d={smoothArea(CHART_REV, 108)} fill="url(#df-area2)" />
                <path d={smoothPath(CHART_REV)} fill="none" stroke="#6366f1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="490" y1="28" x2="490" y2="108" stroke="rgba(99,102,241,0.25)" strokeWidth="1" strokeDasharray="2,2" />
                <circle cx="490" cy="28" r="5" fill="#6366f1" fillOpacity="0.2" />
                <circle cx="490" cy="28" r="2.5" fill="#6366f1" />
                {MONTHS.map((m, i) => (
                  <text key={m} x={35 + i * 65} y="112" fontSize="6.5" fill="rgba(255,255,255,0.2)" textAnchor="middle">{m}</text>
                ))}
              </svg>
              <div className="pointer-events-none absolute" style={{ right: "2%", top: 0 }}>
                <div className="rounded-lg px-2.5 py-1.5" style={{ background: "#13132a", border: "1px solid rgba(99,102,241,0.4)", boxShadow: "0 4px 16px rgba(0,0,0,0.5)" }}>
                  <p className="mb-0.5 text-[7px] text-zinc-500">Aug 2025</p>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[12px] font-bold text-white">$2.4M</span>
                    <span className="text-[8px] font-medium text-emerald-400">↑ 18.2%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom row */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.055)" }}>
              <p className="mb-2.5 text-[10px] font-semibold text-zinc-200">Top sources</p>
              <div className="space-y-2">
                {SOURCES.map((s) => (
                  <div key={s.label} className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ background: s.clr }} />
                    <span className="w-20 flex-shrink-0 truncate text-[8px] text-zinc-500">{s.label}</span>
                    <div className="h-1 flex-1 overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                      <div className="h-full rounded-full" style={{ width: `${s.pct}%`, background: s.clr, opacity: 0.65 }} />
                    </div>
                    <span className="w-9 flex-shrink-0 text-right text-[8px] text-zinc-600">{s.count}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.055)" }}>
              <p className="mb-2.5 text-[10px] font-semibold text-zinc-200">Recent events</p>
              <div className="space-y-2">
                {EVENTS.map((e, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div
                      className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full text-[7px] font-bold text-white"
                      style={{ background: e.ok ? "rgba(16,185,129,0.8)" : "rgba(244,63,94,0.8)" }}
                    >{e.ok ? "✓" : "!"}</div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[8.5px] text-zinc-300">{e.event}</p>
                      <p className="truncate text-[7px] text-zinc-600">{e.user}</p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className={`text-[8px] font-semibold ${e.ok ? "text-emerald-400" : "text-rose-400"}`}>{e.amount}</p>
                      <p className="text-[7px] text-zinc-700">{e.ago}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Nav ─────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Features",  href: "#features"  },
  { label: "Pricing",   href: "#pricing"   },
  { label: "Customers", href: "#customers" },
];

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed left-0 right-0 top-0 z-50"
      style={{
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,10,15,0.9)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Top accent stripe */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.6) 40%, rgba(99,102,241,0.6) 60%, transparent 100%)" }} />

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6 sm:px-8">
        <a href="#" className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500">
            <BarChart2 className="h-4 w-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-bold tracking-tight text-white">Dataflow</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-md px-3 py-1.5 text-sm text-zinc-500 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <a href="#" className="text-sm text-zinc-600 transition-colors hover:text-white">
            Sign in
          </a>
          <a
            href="#pricing"
            className="flex items-center gap-1.5 rounded-lg bg-indigo-500 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400"
          >
            Start free trial
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-zinc-500 transition-colors hover:text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="px-6 pb-5 pt-3 md:hidden" style={{ borderTop: "1px solid rgba(255,255,255,0.06)", background: "#0a0a0f" }}>
          <nav className="flex flex-col gap-0.5">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-3 border-t pt-3" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
              <a href="#pricing" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-lg bg-indigo-500 py-2.5 text-sm font-medium text-white">
                Start free trial <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-0 sm:pt-44">
      {/* Very subtle radial glow, top-left biased */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 0%, rgba(99,102,241,0.14) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        {/* Badge */}
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8" style={{ background: "#6366f1" }} />
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Public beta · 14,000 teams
          </span>
        </div>

        {/* Headline — left-aligned, large */}
        <h1 className="max-w-5xl text-[clamp(42px,7vw,88px)] font-bold leading-[0.95] tracking-tight text-white">
          The analytics layer
          <br />
          <span
            style={{
              background: "linear-gradient(130deg, #818cf8 0%, #a78bfa 55%, #818cf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            your team actually
          </span>
          <br />
          understands.
        </h1>

        {/* Subheadline + CTAs */}
        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="max-w-md text-lg leading-relaxed text-zinc-400">
              Turn raw data into clear decisions.
              <br className="hidden sm:block" />
              No SQL required.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#pricing"
                className="flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-400"
                style={{ boxShadow: "0 8px 28px rgba(99,102,241,0.35)" }}
              >
                Start free trial
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#features"
                className="flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition-colors hover:text-white"
              >
                See it in action
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-4 text-xs text-zinc-700">
              No credit card · 14-day trial · Cancel anytime
            </p>
          </div>

          {/* Inline stat strip */}
          <div className="flex shrink-0 items-center gap-6 sm:gap-8 pb-1">
            {[["99.9%","uptime"],["4 min","setup"],["14k+","teams"]].map(([val, lbl]) => (
              <div key={lbl}>
                <p className="text-xl font-bold text-white">{val}</p>
                <p className="text-xs text-zinc-600">{lbl}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard — no browser chrome */}
        <div className="relative mt-16">
          {/* Glow beneath */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 -translate-y-1/3"
            style={{
              height: "180px",
              background: "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(99,102,241,0.22) 0%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />
          <div
            className="relative overflow-hidden rounded-2xl"
            style={{
              border: "1px solid rgba(99,102,241,0.18)",
              boxShadow:
                "0 0 0 1px rgba(255,255,255,0.03) inset," +
                "0 64px 120px rgba(0,0,0,0.95)," +
                "0 0 60px -20px rgba(99,102,241,0.28)",
            }}
          >
            <FakeDashboard />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Logo row ─────────────────────────────────────────────────────

const LOGOS = ["Clearline", "Nordvik", "Pulseco", "Arco Systems", "Fenix", "Wavepath"];

function LogoRow() {
  return (
    <section style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 gap-y-3 px-6 py-6 sm:px-8">
        <span className="mr-4 text-[11px] font-semibold uppercase tracking-widest text-zinc-700">
          Trusted by
        </span>
        {LOGOS.map((name, i) => (
          <Fragment key={name}>
            {i > 0 && <span className="text-zinc-800 select-none">·</span>}
            <span className="text-sm font-semibold text-zinc-500">{name}</span>
          </Fragment>
        ))}
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────

const FEATURES = [
  {
    title: "Real-time pipelines",
    body: "Connect your data sources once and watch metrics update live. From Stripe to Snowflake, your pipeline just works — no engineering ticket required.",
  },
  {
    title: "Team dashboards",
    body: "Share one live view with your whole team. No more Slack threads arguing over which spreadsheet is the real one.",
  },
  {
    title: "Custom report builder",
    body: "Drag, drop, and publish. Build any report your stakeholders ask for without waiting on your data team.",
  },
];

function Features() {
  return (
    <section id="features" className="py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section header */}
        <div className="mb-16 flex items-center gap-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Features
          </span>
          <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
        </div>

        {/* Numbered rows */}
        <div>
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="border-t py-10 sm:py-12"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[3rem_1fr_1.6fr] sm:gap-12 sm:items-start">
                <span
                  className="font-mono text-sm"
                  style={{ color: "rgba(99,102,241,0.5)" }}
                >
                  0{i + 1}
                </span>
                <h3 className="text-xl font-semibold text-white">{f.title}</h3>
                <p className="text-[15px] leading-relaxed text-zinc-500">{f.body}</p>
              </div>
            </div>
          ))}
          <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }} />
        </div>
      </div>
    </section>
  );
}

// ─── Stats ────────────────────────────────────────────────────────

function Stats() {
  return (
    <section
      className="py-20"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0" style={{ "--tw-divide-opacity": "1" } as React.CSSProperties}>
          {[
            { value: "14,000+", label: "teams using Dataflow"  },
            { value: "99.9%",   label: "uptime, guaranteed"    },
            { value: "4 min",   label: "average setup time"    },
          ].map((s) => (
            <div
              key={s.value}
              className="py-10 text-center sm:py-0 sm:px-10 first:sm:pl-0 last:sm:pr-0"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <p className="text-[clamp(40px,5vw,60px)] font-bold leading-none tracking-tight text-white">
                {s.value}
              </p>
              <p className="mt-3 text-sm text-zinc-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    quote: "We were drowning in spreadsheets. Dataflow gave us one place to see everything — and our Monday standups went from 45 minutes to 10.",
    name: "Jordan Reeves",
    role: "Head of Growth, Clearline",
  },
  {
    quote: "I've tried every BI tool out there. Dataflow is the first one my entire team actually opens without me forcing them to.",
    name: "Priya Nambiar",
    role: "VP Operations, Nordvik",
  },
];

function Testimonials() {
  return (
    <section id="customers" className="py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-16 flex items-center gap-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Testimonials
          </span>
          <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
        </div>

        <div className="grid gap-20 sm:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <div key={t.name}>
              {/* Large quote mark */}
              <div
                className="mb-6 text-[64px] leading-none select-none"
                style={{ color: "rgba(99,102,241,0.3)", fontFamily: "Georgia, serif" }}
              >
                &ldquo;
              </div>
              <p className="text-xl font-light leading-[1.6] text-white">
                {t.quote}
              </p>
              <div className="mt-8 flex items-center gap-5">
                <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
                <div className="text-right">
                  <p className="text-sm font-medium text-zinc-300">{t.name}</p>
                  <p className="text-xs text-zinc-600">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────

const PLANS = [
  {
    name: "Starter",
    price: "$49",
    desc: "For small ops and growth teams getting started with real analytics.",
    highlight: false,
    features: [
      "Up to 5 team members",
      "10 data source connections",
      "Unlimited dashboards",
      "30-day data history",
      "Email support",
    ],
  },
  {
    name: "Pro",
    price: "$129",
    desc: "For growing teams that need deeper insight and real-time collaboration.",
    highlight: true,
    features: [
      "Unlimited team members",
      "Unlimited data sources",
      "Custom report builder",
      "2-year data history",
      "Real-time alerts",
      "Priority support",
    ],
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-28" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-16 flex items-center gap-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Pricing
          </span>
          <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
          <span className="text-xs text-zinc-600">No hidden fees. Cancel anytime.</span>
        </div>

        {/* Plans side-by-side inside a single bordered container */}
        <div
          className="overflow-hidden rounded-2xl"
          style={{ border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <div className="grid sm:grid-cols-2 sm:divide-x" style={{ "--tw-divide-opacity": "1" } as React.CSSProperties}>
            {PLANS.map((p) => (
              <div
                key={p.name}
                className="p-8 sm:p-10"
                style={{
                  background: p.highlight ? "rgba(99,102,241,0.04)" : "rgba(255,255,255,0.01)",
                  borderColor: "rgba(255,255,255,0.06)",
                }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm font-semibold text-zinc-300">{p.name}</span>
                  {p.highlight && (
                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                      Most popular
                    </span>
                  )}
                </div>

                <div className="mb-2 flex items-baseline gap-1">
                  <span className="text-[clamp(48px,5vw,64px)] font-bold leading-none tracking-tight text-white">
                    {p.price}
                  </span>
                  <span className="text-sm text-zinc-600">/month</span>
                </div>
                <p className="mb-8 text-sm leading-relaxed text-zinc-500">{p.desc}</p>

                <a
                  href="#"
                  className="mb-10 block rounded-xl py-3 text-center text-sm font-semibold transition-colors"
                  style={
                    p.highlight
                      ? { background: "#6366f1", color: "#fff" }
                      : {
                          background: "rgba(255,255,255,0.06)",
                          color: "#a1a1aa",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }
                  }
                >
                  Start free trial
                </a>

                <div className="border-t pt-8 space-y-4" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                  {p.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-3">
                      <Check
                        className="h-4 w-4 flex-shrink-0"
                        style={{ color: p.highlight ? "#818cf8" : "#52525b" }}
                      />
                      <span className="text-sm text-zinc-400">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────

function CtaSection() {
  return (
    <section
      className="py-20"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to see your data clearly?
            </h2>
            <p className="mt-3 text-zinc-500">
              Join 14,000 teams. Takes 4 minutes to set up.
            </p>
          </div>
          <a
            href="#pricing"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-indigo-500 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-400"
            style={{ boxShadow: "0 8px 36px rgba(99,102,241,0.4)" }}
          >
            Start your free trial
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-12 grid gap-10 sm:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500">
                <BarChart2 className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-sm font-bold text-white">Dataflow</span>
            </div>
            <p className="max-w-[220px] text-sm leading-relaxed text-zinc-600">
              The analytics layer your ops and growth teams actually understand.
            </p>
          </div>

          <div>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-widest text-zinc-600">
              Product
            </p>
            <ul className="space-y-3">
              {["Features", "Pricing", "Changelog", "Roadmap"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-zinc-600 transition-colors hover:text-zinc-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-widest text-zinc-600">
              Company
            </p>
            <ul className="space-y-3">
              {["About", "Blog", "Careers", "Privacy", "Terms"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-zinc-600 transition-colors hover:text-zinc-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="flex flex-col items-start justify-between gap-3 border-t pt-8 sm:flex-row sm:items-center"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <p className="text-xs text-zinc-700">© 2025 Dataflow, Inc. All rights reserved.</p>
          <p className="text-xs text-zinc-700">Built for teams that move fast.</p>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────

export default function DataflowPage() {
  return (
    <div style={{ background: "#0a0a0f" }} className="min-h-screen text-white">
      <Nav />
      <main>
        <Hero />
        <LogoRow />
        <Features />
        <Stats />
        <Testimonials />
        <Pricing />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
