import { ArrowRight, Play } from "lucide-react";
import DashboardMockup from "./DashboardMockup";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Grid background */}
      <div className="grid-bg absolute inset-0 pointer-events-none" />

      {/* Glow orbs */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/4 w-[800px] h-[800px] rounded-full"
        style={{
          background: "radial-gradient(ellipse at center, rgba(99,102,241,0.15) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full"
        style={{
          background: "radial-gradient(ellipse at center, rgba(168,85,247,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          <span className="text-xs font-medium text-indigo-300 tracking-wide">New: Client Portal 2.0 is live</span>
          <ArrowRight className="h-3 w-3 text-indigo-400" />
        </div>

        {/* Headline */}
        <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight sm:text-7xl leading-[1.05]">
          <span className="gradient-text">Project management</span>
          <br />
          <span className="gradient-text-accent">built for agencies</span>
          <br />
          <span className="gradient-text">that ship.</span>
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-8 max-w-2xl text-lg text-zinc-400 leading-relaxed">
          Orbit unifies your timelines, client feedback, and creative assets into one focused workspace—so your team spends less time coordinating and more time creating.
        </p>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="group flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400 transition-all hover:shadow-indigo-400/30 hover:shadow-xl"
          >
            Start free trial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#features"
            className="flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/60 px-6 py-3 text-sm font-medium text-zinc-300 hover:border-zinc-600 hover:text-zinc-100 transition-all"
          >
            <Play className="h-3.5 w-3.5 fill-zinc-400 text-zinc-400" />
            Watch demo
          </a>
        </div>

        {/* Trust line */}
        <p className="mt-6 text-sm text-zinc-500">
          No credit card required · Free 14-day trial · Cancel anytime
        </p>

        {/* Dashboard Mockup */}
        <div className="mt-20 relative mx-auto max-w-5xl float">
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: "radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.2) 0%, transparent 60%)",
              filter: "blur(40px)",
              transform: "translateY(-20px)",
            }}
          />
          <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/80 shadow-2xl overflow-hidden glow-purple">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
