const tasks = [
  { label: "Brand Strategy & Research", status: "Done", width: "100%", color: "bg-emerald-500", members: ["A", "J"] },
  { label: "Visual Identity System", status: "In Review", width: "75%", color: "bg-indigo-500", members: ["K", "M", "T"] },
  { label: "Website Redesign", status: "In Progress", width: "48%", color: "bg-violet-500", members: ["R", "K"] },
  { label: "Social Media Templates", status: "In Progress", width: "30%", color: "bg-amber-500", members: ["J"] },
  { label: "Campaign Launch Assets", status: "To Do", width: "0%", color: "bg-zinc-600", members: ["A", "M"] },
];

const statusStyles: Record<string, string> = {
  Done: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
  "In Review": "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20",
  "In Progress": "bg-violet-500/15 text-violet-400 border border-violet-500/20",
  "To Do": "bg-zinc-800 text-zinc-400 border border-zinc-700",
};

const kanban = [
  { col: "Backlog", count: 4, color: "text-zinc-400", items: ["Client onboarding deck", "Icon set v2"] },
  { col: "In Progress", count: 6, color: "text-violet-400", items: ["Homepage hero", "Style guide"] },
  { col: "In Review", count: 3, color: "text-indigo-400", items: ["Logo variants", "Brand book"] },
  { col: "Done", count: 18, color: "text-emerald-400", items: ["Moodboard", "Typeface selection"] },
];

export default function DashboardMockup() {
  return (
    <div className="flex flex-col select-none">
      {/* Top bar */}
      <div className="flex items-center gap-3 border-b border-zinc-800 bg-zinc-950/80 px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        </div>
        <div className="flex items-center gap-4 ml-3">
          {["Timeline", "Board", "Assets", "Docs"].map((tab, i) => (
            <span
              key={tab}
              className={`text-xs font-medium pb-0.5 ${
                i === 0
                  ? "text-indigo-400 border-b border-indigo-400"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {tab}
            </span>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="h-6 w-24 rounded bg-zinc-800 text-xs text-zinc-500 flex items-center px-2">
            <span>Q3 Rebrand</span>
          </div>
          <div className="flex -space-x-1.5">
            {["bg-indigo-500", "bg-violet-500", "bg-rose-500"].map((c, i) => (
              <div key={i} className={`h-5 w-5 rounded-full ${c} border border-zinc-900 flex items-center justify-center`}>
                <span className="text-[8px] font-bold text-white">
                  {["A", "K", "M"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col sm:flex-row min-h-[340px]">
        {/* Sidebar */}
        <div className="hidden sm:flex w-44 flex-col border-r border-zinc-800 bg-zinc-950/50 p-3 gap-0.5">
          {["Rebrand Campaign", "Website v3", "Social Q3", "Client: Novex", "Client: Arca"].map((item, i) => (
            <div
              key={item}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                i === 0 ? "bg-zinc-800 text-zinc-100" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              <div className={`h-1.5 w-1.5 rounded-full ${["bg-indigo-500", "bg-violet-500", "bg-amber-500", "bg-emerald-500", "bg-rose-500"][i]}`} />
              <span className="text-xs font-medium truncate">{item}</span>
            </div>
          ))}
          <div className="mt-auto pt-3 border-t border-zinc-800">
            <div className="flex items-center gap-2 px-2">
              <div className="h-5 w-5 rounded-full bg-indigo-500 flex items-center justify-center">
                <span className="text-[8px] font-bold text-white">L</span>
              </div>
              <span className="text-xs text-zinc-400">Lennox A.</span>
            </div>
          </div>
        </div>

        {/* Main pane */}
        <div className="flex-1 overflow-hidden">
          {/* Timeline header */}
          <div className="flex items-center justify-between border-b border-zinc-800/60 bg-zinc-950/30 px-4 py-2">
            <div>
              <p className="text-xs font-semibold text-zinc-100">Q3 Brand Refresh Campaign</p>
              <p className="text-[10px] text-zinc-500 mt-0.5">Jul 1 → Sep 30 · 14 weeks · 5 milestones</p>
            </div>
            <div className="flex gap-2">
              <div className="rounded border border-zinc-700 px-2 py-0.5 text-[10px] text-zinc-400">Week</div>
              <div className="rounded bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 text-[10px] text-indigo-400">Month</div>
            </div>
          </div>

          {/* Timeline rows */}
          <div className="px-4 py-3 space-y-2.5">
            {/* Month markers */}
            <div className="flex gap-1 mb-1 pl-40">
              {["Jul", "Aug", "Sep"].map((m) => (
                <div key={m} className="flex-1 text-center text-[10px] text-zinc-600 font-medium">{m}</div>
              ))}
            </div>

            {tasks.map((task) => (
              <div key={task.label} className="flex items-center gap-3">
                <div className="w-36 flex-shrink-0 flex items-center justify-between gap-2">
                  <p className="text-[10px] text-zinc-300 truncate font-medium">{task.label}</p>
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <div className="relative h-5 rounded-md bg-zinc-800/60 overflow-hidden">
                    <div
                      className={`absolute inset-y-0 left-0 ${task.color} rounded-md opacity-80`}
                      style={{ width: task.width }}
                    />
                    {task.width !== "0%" && (
                      <div className="absolute inset-0 flex items-center px-2">
                        <span className="text-[9px] font-semibold text-white/80">
                          {task.width === "100%" ? "Complete" : `${task.width} done`}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full ${statusStyles[task.status]}`}>
                    {task.status}
                  </span>
                </div>
                <div className="flex -space-x-1 flex-shrink-0">
                  {task.members.slice(0, 2).map((m, i) => (
                    <div
                      key={i}
                      className="h-4 w-4 rounded-full bg-zinc-700 border border-zinc-900 flex items-center justify-center"
                    >
                      <span className="text-[7px] font-bold text-zinc-300">{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Mini Kanban preview */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {kanban.map((col) => (
                <div key={col.col} className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[9px] font-semibold ${col.color}`}>{col.col}</span>
                    <span className="text-[9px] text-zinc-600 font-medium">{col.count}</span>
                  </div>
                  <div className="space-y-1.5">
                    {col.items.map((item) => (
                      <div key={item} className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-1">
                        <p className="text-[8px] text-zinc-400 leading-tight">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
