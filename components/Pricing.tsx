"use client";

import { useState } from "react";
import { CheckCircle2, Zap, ArrowRight } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    monthly: 49,
    annual: 39,
    description: "Perfect for small studios getting off the ground.",
    cta: "Start free trial",
    ctaStyle:
      "border border-zinc-700 bg-zinc-900/60 text-zinc-200 hover:border-zinc-600 hover:bg-zinc-800/60",
    highlight: false,
    badge: null,
    features: [
      "Up to 5 team members",
      "10 active projects",
      "Client portal (1 brand)",
      "Timeline & board views",
      "Asset hub (10 GB)",
      "Email support",
    ],
  },
  {
    name: "Studio",
    monthly: 149,
    annual: 119,
    description: "For growing agencies managing multiple clients at once.",
    cta: "Start free trial",
    ctaStyle:
      "bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400",
    highlight: true,
    badge: "Most popular",
    features: [
      "Up to 25 team members",
      "Unlimited projects",
      "Client portals (unlimited)",
      "All timeline & board views",
      "Asset hub (100 GB)",
      "Analytics dashboard",
      "Priority email & chat support",
      "Custom project templates",
    ],
  },
  {
    name: "Agency",
    monthly: 349,
    annual: 279,
    description: "For established agencies that need enterprise-grade control.",
    cta: "Talk to sales",
    ctaStyle:
      "border border-zinc-700 bg-zinc-900/60 text-zinc-200 hover:border-zinc-600 hover:bg-zinc-800/60",
    highlight: false,
    badge: null,
    features: [
      "Unlimited team members",
      "Unlimited projects",
      "White-label portals",
      "SSO / SAML",
      "Asset hub (1 TB)",
      "Advanced analytics & exports",
      "SLA & dedicated CSM",
      "Custom integrations",
      "Audit logs & permissions",
    ],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="relative py-28 sm:py-36">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(99,102,241,0.07) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-indigo-400 tracking-widest uppercase mb-4">
            Pricing
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight gradient-text leading-tight">
            Simple, transparent pricing
          </h2>
          <p className="mt-5 text-zinc-400 max-w-lg mx-auto text-lg">
            Start free for 14 days. No credit card required.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-zinc-800 bg-zinc-900/60 p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                !annual
                  ? "bg-zinc-800 text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                annual
                  ? "bg-zinc-800 text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Annual
              <span className="rounded-full bg-emerald-500/15 border border-emerald-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Tier cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl p-7 transition-all duration-200 ${
                tier.highlight
                  ? "border border-indigo-500/50 bg-gradient-to-b from-indigo-500/10 to-zinc-900/60 shadow-xl shadow-indigo-500/10"
                  : "border border-zinc-800 bg-zinc-900/40 card-hover"
              }`}
            >
              {/* Popular badge */}
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-indigo-500/30">
                    <Zap className="h-3 w-3 fill-white" />
                    {tier.badge}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-base font-semibold text-zinc-100 mb-1">{tier.name}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{tier.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold text-zinc-50 tracking-tight">
                    ${annual ? tier.annual : tier.monthly}
                  </span>
                  <span className="text-zinc-500 text-sm mb-1">/mo</span>
                </div>
                {annual && (
                  <p className="text-xs text-zinc-500 mt-1">
                    Billed annually · ${tier.annual * 12}/yr
                  </p>
                )}
              </div>

              {/* CTA */}
              <a
                href="#"
                className={`flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all mb-7 ${tier.ctaStyle}`}
              >
                {tier.cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>

              {/* Divider */}
              <div className="border-t border-zinc-800 mb-6" />

              {/* Features */}
              <ul className="space-y-3 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`h-4 w-4 flex-shrink-0 mt-0.5 ${
                        tier.highlight ? "text-indigo-400" : "text-zinc-500"
                      }`}
                      strokeWidth={2}
                    />
                    <span className="text-sm text-zinc-400">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Enterprise note */}
        <p className="text-center mt-10 text-sm text-zinc-500">
          Need a custom contract or volume discount?{" "}
          <a href="#" className="text-indigo-400 hover:text-indigo-300 font-medium underline underline-offset-2 transition-colors">
            Talk to our sales team →
          </a>
        </p>
      </div>
    </section>
  );
}
