import {
  LayoutDashboard,
  Users,
  FolderOpen,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: LayoutDashboard,
    accent: "text-indigo-400",
    iconBg: "bg-indigo-500/10 border-indigo-500/20",
    title: "Visual Timelines",
    description:
      "Gantt-style project views purpose-built for creative workflows. Drag to reschedule, collapse phases, and surface blockers before they become fires.",
    bullets: ["Auto-scheduling with dependencies", "Milestone & phase tracking", "Critical path highlighting"],
  },
  {
    icon: Users,
    accent: "text-violet-400",
    iconBg: "bg-violet-500/10 border-violet-500/20",
    title: "Client Portals",
    description:
      "Give clients a branded portal to review work, leave comments, and approve deliverables—no more long email threads or version-confusion.",
    bullets: ["Branded with your agency domain", "Contextual feedback on assets", "One-click approval workflows"],
  },
  {
    icon: FolderOpen,
    accent: "text-rose-400",
    iconBg: "bg-rose-500/10 border-rose-500/20",
    title: "Asset Hub",
    description:
      "A single source of truth for every file, font, and brand asset. Version history, usage tracking, and instant preview built in.",
    bullets: ["Version control with rollback", "Design file previews", "Usage & rights tracking"],
  },
  {
    icon: BarChart3,
    accent: "text-amber-400",
    iconBg: "bg-amber-500/10 border-amber-500/20",
    title: "Agency Analytics",
    description:
      "Understand team utilization, project velocity, and client profitability at a glance. Make resourcing decisions backed by data, not gut feel.",
    bullets: ["Utilization & capacity planning", "Project profitability reports", "Client health scores"],
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-indigo-400 tracking-widest uppercase mb-4">
            Everything you need
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight gradient-text leading-tight">
            Built for the way agencies work
          </h2>
          <p className="mt-5 text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Not a generic PM tool repurposed for agencies. Orbit was designed
            from the ground up for creative teams and their clients.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="card-hover group relative rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8"
              >
                {/* Subtle corner glow on hover */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: "radial-gradient(circle at top left, rgba(99,102,241,0.06) 0%, transparent 60%)"
                  }}
                />

                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${f.iconBg} mb-6`}>
                  <Icon className={`h-5 w-5 ${f.accent}`} strokeWidth={1.75} />
                </div>

                <h3 className="text-lg font-semibold text-zinc-100 mb-2">{f.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">{f.description}</p>

                <ul className="space-y-2">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className={`h-4 w-4 ${f.accent} flex-shrink-0 mt-0.5`} strokeWidth={2} />
                      <span className="text-sm text-zinc-400">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
