"use client"

import { Globe, Users, Award, ShieldCheck, Rocket } from "lucide-react"

export default function AboutPreview() {
  return (
    <div className="relative">
      <div className="relative p-6 rounded-2xl glassmorphism glow-border overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="about-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgb(136, 192, 208)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#about-grid)" />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Company Overview</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
              <span className="text-xs text-accent font-medium">Active & Scaling</span>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-background/50 border border-primary/20 hover:border-primary/40 transition">
              <p className="text-xs text-slate-400 mb-1">Global Reach</p>
              <p className="text-2xl font-bold text-primary">40+ Nations</p>
            </div>
            <div className="p-3 rounded-lg bg-background/50 border border-accent/20 hover:border-accent/40 transition">
              <p className="text-xs text-slate-400 mb-1">Tech Team</p>
              <p className="text-2xl font-bold text-accent">120+ Experts</p>
            </div>
          </div>

          {/* Progress Bars */}
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Enterprise Uptime SLA</span>
                <span className="text-primary font-semibold">99.99%</span>
              </div>
              <div className="h-2 rounded-full bg-background/50 border border-slate-700/50 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full w-[99.99%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Client Retention Rate</span>
                <span className="text-accent font-semibold">98.5%</span>
              </div>
              <div className="h-2 rounded-full bg-background/50 border border-slate-700/50 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-accent to-primary rounded-full w-[98.5%]"></div>
              </div>
            </div>
          </div>

          {/* Key Pillars */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-300">NovaTech Pillars</p>
            <div className="space-y-2">
              {[
                { icon: Rocket, label: "8+ Years of Continuous Innovation", color: "text-primary" },
                { icon: Globe, label: "250+ Global Enterprises Empowered", color: "text-accent" },
                { icon: Users, label: "Customer Satisfaction Index: 99.4%", color: "text-primary" },
                { icon: ShieldCheck, label: "Enterprise Security & Privacy First", color: "text-slate-400" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 text-xs text-slate-300 p-2.5 rounded-lg bg-background/40 border border-slate-700/40"
                >
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
