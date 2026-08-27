'use client'

import { Sparkles, Lock, Eye, Zap, BarChart3, Users, Workflow, ArrowRight, Layers, ShieldCheck, CheckCircle2, TrendingUp, Cpu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import SolutionsPreview from '@/components/solutions-preview'
import Footer from '@/components/sections/footer'
import Link from 'next/link'

export default function Services() {
  const services = [
    {
      icon: Eye,
      title: 'AI & Automation',
      description: 'Automate repetitive workflows and improve productivity with intelligent technology.',
      features: ['Workflow Automation', 'Intelligent Agents', 'Process Optimization', 'AI System Integration']
    },
    {
      icon: BarChart3,
      title: 'SaaS Solutions',
      description: 'Scalable cloud-based software designed for modern business operations.',
      features: ['Cloud Software', 'Multi-Tenant Architecture', 'API Integrations', 'Scalable Workflows']
    },
    {
      icon: Zap,
      title: 'Cloud Solutions',
      description: 'Flexible and reliable cloud technology built to support growing businesses.',
      features: ['Cloud Infrastructure', 'Migration & Setup', 'Performance Optimization', 'High Availability']
    },
    {
      icon: BarChart3,
      title: 'Data Intelligence',
      description: 'Turn business data into clear insights that support smarter decisions.',
      features: ['Analytics Dashboards', 'Data Visualization', 'Predictive Modeling', 'Business Insights']
    },
    {
      icon: Lock,
      title: 'Digital Product Development',
      description: 'Transform ideas into powerful, intuitive, and scalable digital products.',
      features: ['Web & Mobile Apps', 'UI/UX Design', 'Full-stack Engineering', 'Product Strategy']
    },
    {
      icon: Users,
      title: 'Business Automation',
      description: 'Connect workflows, reduce manual processes, and improve operational efficiency.',
      features: ['System Integration', 'Workflow Streamlining', 'Operational Efficiency', 'Custom Bot Solutions']
    },
  ]

  const workflowSteps = [
    {
      step: '01',
      title: 'Event & Data Streaming',
      desc: 'Seamless real-time ingestion from existing databases, webhooks, and enterprise APIs.',
      badge: 'Real-Time Ingestion',
      icon: Layers,
    },
    {
      step: '02',
      title: 'AI & LLM Inference',
      desc: 'Intelligent decision models process vectors, analyze context, and validate business rules.',
      badge: 'Sub-25ms Latency',
      icon: Cpu,
    },
    {
      step: '03',
      title: 'Autonomous Dispatch',
      desc: 'Automated workflow triggers execute actions instantly without manual human intervention.',
      badge: 'Zero Friction',
      icon: Workflow,
    },
    {
      step: '04',
      title: 'Analytics Telemetry',
      desc: 'Continuous real-time performance monitoring, error fallback, and executive metrics.',
      badge: '99.99% Reliability',
      icon: TrendingUp,
    },
  ]

  const roiComparisons = [
    {
      feature: 'Deployment Velocity',
      legacy: 'Months of manual integration & setup',
      novatech: 'Instant API setup in under 15 minutes',
      advantage: '10x Faster Deployment',
    },
    {
      feature: 'Operational Overhead',
      legacy: 'High manual maintenance & engineering costs',
      novatech: 'Automated self-healing cloud infrastructure',
      advantage: '85% Cost Reduction',
    },
    {
      feature: 'Scalability SLA',
      legacy: 'Risk of downtime during peak traffic spikes',
      novatech: 'Auto-scaling global edge routing nodes',
      advantage: '99.99% Guaranteed Uptime',
    },
    {
      feature: 'Security & Compliance',
      legacy: 'Complex fragmented security audits',
      novatech: 'SOC2 & ISO 27001 zero-trust encryption built-in',
      advantage: 'Enterprise Grade',
    },
  ]

  return (
    <main className="relative bg-background text-foreground overflow-hidden">
      {/* Hero Section formatted like Home page */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0015] via-[#1a0a2e] to-[#0a0015]"></div>

        {/* Decorative glow orbs */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-40 right-20 w-40 h-40 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-20 max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              {/* Decorative sparkle */}
              <div className="inline-flex items-center gap-2 text-accent/80">
                <Sparkles className="w-5 h-5" />
                <span className="text-sm font-medium">NovaTech Solutions</span>
              </div>

              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-semibold text-balance leading-tight neon-text-glow">
                  Technology Built <span className="text-accent">for Growth.</span>
                </h1>
               
                <p className="text-xl text-muted-foreground leading-relaxed">
                  We create modern digital solutions that help businesses automate operations, improve productivity, understand their data, and scale faster.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/join">
                  <Button
                    size="lg"
                    className="bg-white text-black hover:bg-white/90 font-semibold rounded-full px-8 "
                  >
                    Get Started
                  </Button>
                </Link>
                <a href="#solutions-grid">
                  <Button
                    size="lg"
                    className="border-2 border-accent bg-transparent rounded-full px-8 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:bg-primary/90 h-10 has-[>svg]:px-4 bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg cursor-pointer"
                  >
                    Explore Solutions
                  </Button>
                </a>
              </div>

              <div className="text-sm text-muted-foreground">99 SW 8th St, Miami, FL 33130</div>
            </div>

            <div className="hidden lg:flex flex-col items-center gap-8">
              <div className="w-full">
                <SolutionsPreview />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Content Body */}
      <div className="relative z-10 py-16">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {/* Main Services Grid */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-semibold mb-3">Comprehensive Digital Solutions</h2>
              <p className="text-muted-foreground text-lg">Designed for enterprises and fast-growing organizations requiring high reliability.</p>
            </div>
            <div id="solutions-grid" className="grid md:grid-cols-2 gap-8 scroll-mt-24">
              {services.map((service, idx) => {
                const Icon = service.icon
                return (
                  <div
                    key={idx}
                    className="bg-card/50 border-2 border-primary/30 rounded-2xl p-8 hover:border-accent transition-all hover:shadow-lg group"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon className="w-7 h-7 text-background" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold text-foreground">{service.title}</h3>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6">{service.description}</p>

                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, fidx) => (
                        <div key={fidx} className="flex items-center gap-2 text-sm text-accent">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Link href="/join">
                      <Button className="bg-gradient-to-r from-primary to-accent text-background font-semibold rounded-full w-full hover:shadow-lg">
                        Get Started
                      </Button>
                    </Link>
                  </div>
                )
              })}
            </div>
          </div>

          {/* NEW UNIQUE SECTION 1: Architectural Execution Flow Engine */}
          <div className="bg-gradient-to-br from-card/60 via-background to-card/40 border-2 border-primary/20 rounded-3xl p-8 lg:p-12 relative overflow-hidden">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
                <Workflow className="w-3.5 h-3.5" /> Platform Architecture
              </div>
              <h2 className="text-3xl lg:text-4xl font-semibold mb-4">How NovaTech Engine Operates</h2>
              <p className="text-muted-foreground text-lg">
                An end-to-end intelligent orchestration layer connecting your software, cloud data, and automated workflows.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              {workflowSteps.map((step, idx) => {
                const StepIcon = step.icon
                return (
                  <div 
                    key={idx}
                    className="bg-background/60 border border-slate-800 hover:border-accent rounded-2xl p-6 relative group transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-3xl font-extrabold text-accent/30 group-hover:text-accent transition-colors font-mono">
                        {step.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors">
                        <StepIcon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-6">{step.desc}</p>

                    <div className="pt-3 border-t border-slate-800/80">
                      <span className="text-[11px] font-semibold text-accent bg-accent/10 px-2.5 py-1 rounded-full border border-accent/20 inline-block">
                        {step.badge}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* NEW UNIQUE SECTION 2: Enterprise Impact & ROI Comparison Matrix */}
          <div className="bg-card/40 border-2 border-accent/20 rounded-3xl p-8 lg:p-12 relative">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
                <TrendingUp className="w-3.5 h-3.5" /> Measurable Impact
              </div>
              <h2 className="text-3xl font-semibold mb-4">Legacy vs. NovaTech Autonomous Stack</h2>
              <p className="text-muted-foreground text-lg">
                See how upgrading to NovaTech modernization reduces overhead and speeds deployment.
              </p>
            </div>

            <div className="space-y-4">
              {roiComparisons.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-background/50 border border-slate-800 rounded-2xl p-6 grid lg:grid-cols-12 gap-6 items-center hover:border-primary/40 transition"
                >
                  <div className="lg:col-span-3">
                    <h4 className="text-lg font-bold text-foreground">{item.feature}</h4>
                    <span className="inline-block mt-1 text-xs font-semibold text-accent bg-accent/10 border border-accent/20 px-2.5 py-0.5 rounded-full">
                      {item.advantage}
                    </span>
                  </div>

                  <div className="lg:col-span-4 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs text-slate-300">
                    <span className="font-semibold text-destructive uppercase block mb-1">Traditional Method</span>
                    {item.legacy}
                  </div>

                  <div className="lg:col-span-5 p-3 rounded-xl bg-primary/10 border border-primary/30 text-xs text-slate-200">
                    <span className="font-semibold text-accent uppercase block mb-1">NovaTech Advantage</span>
                    {item.novatech}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/30 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-semibold mb-4">Ready to Scale Your Organization?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our technology team to discuss your project needs.
            </p>
            <Link href="/contact">
              <Button className="bg-gradient-to-r from-primary to-accent text-background font-semibold rounded-full px-8">
                Get Started
              </Button>
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}

