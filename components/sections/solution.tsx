"use client"

import { Shield, Zap, Eye, BarChart3 } from "lucide-react"

export default function Solution() {
  const features = [
    {
      title: "AI & Automation",
      description: "Automate repetitive workflows and improve productivity with intelligent technology",
      icon: Eye,
    },
    {
      title: "SaaS Solutions",
      description: "Scalable cloud-based software designed for modern business operations",
      icon: Zap,
    },
    {
      title: "Cloud Solutions",
      description: "Flexible and reliable cloud technology built to support growing businesses",
      icon: Shield,
    },
    {
      title: "Data Intelligence",
      description: "Turn business data into clear insights that support smarter decisions",
      icon: BarChart3,
    },
  ]

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-balance neon-text-glow">
            One Platform. Total Innovation.
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Everything you need to build, automate, and scale your digital operations.
          </p>
        </div>

        {/* Solution Features Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="bg-primary/10 p-8 rounded-xl glassmorphism border border-primary/20 hover:border-accent transition group">
                <Icon className="w-10 h-10 text-primary group-hover:text-accent transition mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
