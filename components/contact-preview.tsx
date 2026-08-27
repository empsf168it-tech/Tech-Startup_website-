"use client"

import { MessageSquare, Clock, Headphones, ShieldCheck, Mail, Check } from "lucide-react"

export default function ContactPreview() {
  return (
    <div className="relative">
      <div className="relative p-6 rounded-2xl glassmorphism glow-border overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="contact-grid-pat" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgb(136, 192, 208)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#contact-grid-pat)" />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Support & Advisory Desk</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
              <span className="text-xs text-accent font-medium">Live 24/7</span>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-background/50 border border-primary/20 hover:border-primary/40 transition">
              <p className="text-xs text-slate-400 mb-1">First Response SLA</p>
              <p className="text-2xl font-bold text-primary">&lt; 15 Mins</p>
            </div>
            <div className="p-3 rounded-lg bg-background/50 border border-accent/20 hover:border-accent/40 transition">
              <p className="text-xs text-slate-400 mb-1">Support Rating</p>
              <p className="text-2xl font-bold text-accent">98.9%</p>
            </div>
          </div>

          {/* Active Help Desk Channels */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-300">Live Communication Channels</p>
            <div className="space-y-2">
              {[
                { icon: Headphones, label: "24/7 Technical Support Desk", status: "Online", color: "text-primary" },
                { icon: MessageSquare, label: "Enterprise Sales & Partnerships", status: "Available", color: "text-accent" },
                { icon: Mail, label: "Solutions & Architecture Advisory", status: "Active", color: "text-primary" },
                { icon: ShieldCheck, label: "Security & Compliance Inquiries", status: "Verified", color: "text-slate-400" },
              ].map((channel, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-xs text-slate-300 p-2.5 rounded-lg bg-background/40 border border-slate-700/40"
                >
                  <div className="flex items-center gap-2.5">
                    <channel.icon className={`w-4 h-4 ${channel.color}`} />
                    <span className="font-medium text-foreground">{channel.label}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                    <Check className="w-3 h-3" />
                    {channel.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Indicator */}
          <div className="p-3 rounded-lg bg-primary/10 border border-primary/30 flex items-center gap-3">
            <Clock className="w-5 h-5 text-accent shrink-0" />
            <p className="text-xs text-slate-300 leading-snug">
              Our technology engineering team is active and ready to discuss your project requirements.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
