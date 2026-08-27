"use client"

import { AlertTriangle, TrendingUp, Zap } from "lucide-react"

export default function Problem() {
  const problems = [
    {
      stat: "250+",
      description: "Businesses Powered with intelligent technology",
      icon: TrendingUp,
    },
    {
      stat: "1.2M+",
      description: "Users Reached across global platforms",
      icon: Zap,
    },
    {
      stat: "99.9%",
      description: "Platform Reliability and cloud uptime",
      icon: AlertTriangle,
    },
  ]

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-balance neon-text-glow">Proven Technology Impact</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Delivering scalable AI, cloud, and digital solutions that power modern growth.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <div
                key={index}
                className="p-8 rounded-xl glassmorphism glow-border hover:border-accent  transition group"
              >
                <Icon className="w-8 h-8 text-primary group-hover:text-accent transition mb-4" />
                <h3 className="text-2xl font-semibold text-foreground mb-2">{problem.stat}</h3>
                <p className="text-slate-400">{problem.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
