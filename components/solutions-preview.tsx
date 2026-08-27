"use client"

import { Cpu, Server, BarChart3, Workflow, CheckCircle2 } from "lucide-react"

export default function SolutionsPreview() {
  return (
    <div className="relative">
      <div className="relative p-6 rounded-2xl glassmorphism glow-border overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="solutions-grid-pat" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgb(136, 192, 208)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#solutions-grid-pat)" />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Solutions Intelligence</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <span className="text-xs text-primary font-medium">All Systems Operational</span>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-background/50 border border-primary/20 hover:border-primary/40 transition">
              <p className="text-xs text-slate-400 mb-1">Monthly Workflows</p>
              <p className="text-2xl font-bold text-primary">1.5M+</p>
            </div>
            <div className="p-3 rounded-lg bg-background/50 border border-accent/20 hover:border-accent/40 transition">
              <p className="text-xs text-slate-400 mb-1">Avg Response Latency</p>
              <p className="text-2xl font-bold text-accent">&lt; 25ms</p>
            </div>
          </div>

          {/* Solution Capabilities */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-300">Core Engine Capabilities</p>
            <div className="space-y-2">
              {[
                { icon: Cpu, label: "AI & Autonomous Workflows", desc: "Automate complex business tasks", color: "text-primary" },
                { icon: Server, label: "Scalable Cloud Architecture", desc: "High-throughput cloud setup", color: "text-accent" },
                { icon: BarChart3, label: "Real-Time Data Intelligence", desc: "Predictive analytics & insights", color: "text-primary" },
                { icon: Workflow, label: "Enterprise System Integration", desc: "Seamless API orchestration", color: "text-slate-400" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3 text-xs text-slate-300 p-2.5 rounded-lg bg-background/40 border border-slate-700/40"
                >
                  <div className="flex items-center gap-2.5">
                    <item.icon className={`w-4 h-4 ${item.color}`} />
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-[10px] text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Efficiency Bar */}
          <div className="p-3 rounded-lg bg-background/50 border border-slate-700/50">
            <div className="flex justify-between text-xs text-slate-300 mb-1.5">
              <span>Platform Efficiency Rating</span>
              <span className="text-accent font-bold">99.8%</span>
            </div>
            <div className="h-1.5 rounded-full bg-background/60 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary via-accent to-primary rounded-full w-[99.8%] animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
