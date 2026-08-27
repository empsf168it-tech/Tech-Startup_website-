"use client"

import { Zap, Key, Shield, CheckCircle, Gift } from "lucide-react"

export default function JoinPreview() {
  return (
    <div className="relative">
      <div className="relative p-6 rounded-2xl glassmorphism glow-border overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="join-grid-pat" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgb(136, 192, 208)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#join-grid-pat)" />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Onboarding Pass</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
              <span className="text-xs text-accent font-medium">Instant Activation</span>
            </div>
          </div>

          {/* Trial Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-background/50 border border-primary/20 hover:border-primary/40 transition">
              <p className="text-xs text-slate-400 mb-1">Free Trial Period</p>
              <p className="text-2xl font-bold text-primary">14 Days</p>
            </div>
            <div className="p-3 rounded-lg bg-background/50 border border-accent/20 hover:border-accent/40 transition">
              <p className="text-xs text-slate-400 mb-1">Activation Speed</p>
              <p className="text-2xl font-bold text-accent">&lt; 2 Mins</p>
            </div>
          </div>

          {/* Account Package Perks */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-300">Included Onboarding Benefits</p>
            <div className="space-y-2">
              {[
                { icon: Zap, label: "Immediate Access to Dashboard & Tools", color: "text-primary" },
                { icon: Key, label: "Instant Production & Sandbox API Keys", color: "text-accent" },
                { icon: Shield, label: "Enterprise Security Protocols Included", color: "text-primary" },
                { icon: Gift, label: "Full Suite Capabilities - No Restrictions", color: "text-slate-400" },
              ].map((perk, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 text-xs text-slate-300 p-2.5 rounded-lg bg-background/40 border border-slate-700/40"
                >
                  <perk.icon className={`w-4 h-4 ${perk.color}`} />
                  <span className="font-medium text-foreground">{perk.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notice */}
          <div className="p-3 rounded-lg bg-accent/10 border border-accent/30 flex items-center gap-2.5">
            <CheckCircle className="w-5 h-5 text-accent shrink-0" />
            <p className="text-xs text-slate-300">
              No credit card required. Cancel or upgrade anytime from your dashboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
