const stats = [
  { value: "2,400+", label: "Agencies worldwide" },
  { value: "98%", label: "Client retention" },
  { value: "4.9/5", label: "Average rating" },
  { value: "40%", label: "Less time on admin" },
];

const logos = [
  { name: "Forma Studio", abbr: "FS", color: "text-violet-300" },
  { name: "Meridian Creative", abbr: "MC", color: "text-indigo-300" },
  { name: "Apex & Co.", abbr: "A&", color: "text-rose-300" },
  { name: "Luminary Group", abbr: "LG", color: "text-amber-300" },
  { name: "Crestline Agency", abbr: "CA", color: "text-emerald-300" },
  { name: "Dune Collective", abbr: "DC", color: "text-sky-300" },
];

const testimonials = [
  {
    quote:
      "Orbit replaced three different tools we were juggling. Our clients love the portal, and our PMs finally have a system that matches how we actually work.",
    author: "Sarah Chen",
    role: "Founding Partner, Forma Studio",
    avatar: "SC",
    avatarBg: "bg-violet-500",
  },
  {
    quote:
      "We cut our project kickoff time in half. The timeline view makes it trivially easy to show clients the plan and get sign-off on the first call.",
    author: "Marcus Devlin",
    role: "Operations Director, Meridian Creative",
    avatar: "MD",
    avatarBg: "bg-indigo-500",
  },
  {
    quote:
      "The asset hub alone was worth the switch. No more 'which version is final?'—everyone is always looking at the same file.",
    author: "Priya Anand",
    role: "Creative Director, Luminary Group",
    avatar: "PA",
    avatarBg: "bg-amber-500",
  },
];

export default function SocialProof() {
  return (
    <section id="customers" className="relative py-24 sm:py-32 border-y border-zinc-800/60">
      {/* Subtle gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Logos */}
        <div className="text-center mb-14">
          <p className="text-sm text-zinc-500 uppercase tracking-widest font-medium mb-10">
            Trusted by leading creative agencies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {logos.map((logo) => (
              <div key={logo.name} className="flex items-center gap-2 opacity-50 hover:opacity-80 transition-opacity">
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800 text-xs font-bold ${logo.color}`}>
                  {logo.abbr}
                </div>
                <span className="text-sm font-semibold text-zinc-300 tracking-tight">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-zinc-800/60 rounded-2xl overflow-hidden mb-20 border border-zinc-800">
          {stats.map((s) => (
            <div key={s.label} className="bg-zinc-900/60 px-6 py-8 text-center">
              <p className="text-3xl font-bold text-zinc-100 tracking-tight">{s.value}</p>
              <p className="mt-1 text-sm text-zinc-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="card-hover flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="flex-1 text-sm text-zinc-300 leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3">
                <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full ${t.avatarBg}`}>
                  <span className="text-xs font-bold text-white">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-100">{t.author}</p>
                  <p className="text-xs text-zinc-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
