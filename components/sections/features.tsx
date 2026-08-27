"use client"

import { Search, Cpu, Lock, BarChart3, Users } from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Cpu,
      title: "AI & Automation",
      description: "Automate repetitive workflows and improve productivity with intelligent technology.",
    },
    {
      icon: BarChart3,
      title: "SaaS Solutions",
      description: "Scalable cloud-based software designed for modern business operations.",
    },
    {
      icon: Search,
      title: "Cloud Solutions",
      description: "Flexible and reliable cloud technology built to support growing businesses.",
    },
    {
      icon: BarChart3,
      title: "Data Intelligence",
      description: "Turn business data into clear insights that support smarter decisions.",
    },
    {
      icon: Lock,
      title: "Digital Product Development",
      description: "Transform ideas into powerful, intuitive, and scalable digital products.",
    },
    {
      icon: Users,
      title: "Business Automation",
      description: "Connect workflows, reduce manual processes, and improve operational efficiency.",
    },
  ]

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-primary/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-balance neon-text-glow">Core Technology Solutions</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Everything your team needs to innovate and scale in one unified platform
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="p-8 rounded-xl glassmorphism glow-border hover:border-accent transition group">
                <Icon className="w-10 h-10 text-primary group-hover:text-accent transition mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
