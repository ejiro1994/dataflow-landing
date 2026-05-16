import { Zap, Globe, Code2, Briefcase } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap", "Status"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Resources: ["Documentation", "API Reference", "Integrations", "Community", "Support"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "DPA"],
};

const socials = [
  { icon: Globe, label: "Website", href: "#" },
  { icon: Code2, label: "GitHub", href: "#" },
  { icon: Briefcase, label: "LinkedIn", href: "#" },
];

const integrations = ["Figma", "Slack", "Notion", "Linear", "Jira", "Google Drive", "Dropbox", "Zapier"];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/60 bg-zinc-950">
      {/* Integrations strip */}
      <div className="border-b border-zinc-800/40 py-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span className="text-xs text-zinc-600 font-medium mr-2">Integrates with</span>
            {integrations.map((name) => (
              <span key={name} className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 group mb-4">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500 group-hover:bg-indigo-400 transition-colors">
                <Zap className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-sm font-semibold text-white tracking-tight">Orbit</span>
            </a>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              Project management for creative agencies that ship on time, every time.
            </p>

            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300 transition-all"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>

            {/* SOC2 badge */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2">
              <div className="h-4 w-4 rounded-full border-2 border-emerald-500 flex items-center justify-center">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </div>
              <span className="text-xs text-zinc-400 font-medium">SOC 2 Type II Certified</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-4">
                {group}
              </p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-800/60 pt-7">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Orbit Technologies, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-zinc-600">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
