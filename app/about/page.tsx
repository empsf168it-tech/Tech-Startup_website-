'use client'

import { Sparkles, Shield, Award, Users, Zap, Server, Globe2, Cpu, Linkedin, Twitter, Github, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import AboutPreview from '@/components/about-preview'
import Footer from '@/components/sections/footer'
import Link from 'next/link'

export default function About() {
  const stats = [
    { label: 'Years of Innovation', value: '8+' },
    { label: 'Businesses Served', value: '250+' },
    { label: 'Users Impacted', value: '1M+' },
    { label: 'Digital Solutions', value: '40+' },
  ]

  const values = [
    {
      icon: Shield,
      title: 'Innovation First',
      description: 'Every decision prioritizes building scalable digital solutions for our clients.'
    },
    {
      icon: Users,
      title: 'Customer Focused',
      description: 'We listen to our clients and continuously improve our digital products and platform.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Industry-leading expertise in AI, cloud technology, automation, and software engineering.'
    },
    {
      icon: Zap,
      title: 'Scalability',
      description: 'Cutting-edge technology that empowers businesses to grow with speed and confidence.'
    },
  ]

  const teamMembers = [
    {
      name: 'Dr. Alex Vance',
      role: 'Chief Executive Officer',
      bio: 'Former AI Research Director with 15+ years in distributed systems & enterprise software.',
      initials: 'AV',
      gradient: 'from-blue-600 to-cyan-400',
      expertise: ['AI Strategy', 'Enterprise Architecture'],
    },
    {
      name: 'Sarah Jenkins',
      role: 'Chief Technology Officer',
      bio: 'Ex-AWS Cloud Architect specializing in multi-region serverless infrastructure and high-throughput systems.',
      initials: 'SJ',
      gradient: 'from-emerald-500 to-teal-300',
      expertise: ['Cloud Infrastructure', 'DevOps Automation'],
    },
    {
      name: 'Marcus Chen',
      role: 'Head of AI Engineering',
      bio: 'Pioneer in generative model fine-tuning, autonomous agents, and real-time inference pipelines.',
      initials: 'MC',
      gradient: 'from-purple-600 to-pink-400',
      expertise: ['Autonomous Agents', 'Vector Databases'],
    },
    {
      name: 'Elena Rostova',
      role: 'VP of Product Innovation',
      bio: 'Leading digital product design and developer ecosystem growth across enterprise accounts.',
      initials: 'ER',
      gradient: 'from-amber-500 to-orange-400',
      expertise: ['Product Design', 'SaaS Growth'],
    },
  ]

  const globalNodes = [
    { location: 'US East (N. Virginia)', status: 'Active', latency: '12ms', uptime: '99.99%', load: '42%' },
    { location: 'EU Central (Frankfurt)', status: 'Active', latency: '18ms', uptime: '99.98%', load: '38%' },
    { location: 'AP South (Singapore)', status: 'Active', latency: '24ms', uptime: '99.99%', load: '51%' },
    { location: 'SA East (São Paulo)', status: 'Active', latency: '32ms', uptime: '99.97%', load: '29%' },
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
                <span className="text-sm font-medium">About NovaTech</span>
              </div>

              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-semibold text-balance leading-tight neon-text-glow">
                  Pioneering Next-Gen <span className="text-accent">Technology.</span>
                </h1>
               
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Building technology that helps ambitious businesses move faster, work smarter, and grow with confidence.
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
                <a href="#mission">
                  <Button
                    size="lg"
                    className="border-2 border-accent bg-transparent rounded-full px-8 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:bg-primary/90 h-10 has-[>svg]:px-4 bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg cursor-pointer"
                  >
                    Our Mission
                  </Button>
                </a>
              </div>

              <div className="text-sm text-muted-foreground">99 SW 8th St, Miami, FL 33130</div>
            </div>

            <div className="hidden lg:flex flex-col items-center gap-8">
              <div className="w-full">
                <AboutPreview />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Body */}
      <div className="relative z-10 py-16">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {/* Mission & Vision Section */}
          <div id="mission" className="grid md:grid-cols-2 gap-8 scroll-mt-24">
            <div className="bg-card/50 border-2 border-primary/30 rounded-xl p-8">
              <h2 className="text-3xl font-semibold mb-4 text-accent">Our Mission</h2>
              <p className="text-lg text-foreground leading-relaxed">
                Our mission is to make powerful technology accessible to modern businesses. We combine AI, cloud technology, automation, and data intelligence to help organizations simplify operations and create better digital experiences.
              </p>
            </div>

            <div className="bg-card/50 border-2 border-primary/30 rounded-xl p-8">
              <h2 className="text-3xl font-semibold mb-4 text-accent">Our Vision</h2>
              <p className="text-lg text-foreground leading-relaxed">
                To empower businesses with technology that transforms ideas into meaningful digital products and scalable solutions.
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-card/50 border-2 border-accent/30 rounded-xl p-8 text-center hover:border-accent transition-colors">
                <div className="text-4xl font-semibold text-accent mb-2">{stat.value}</div>
                <div className="text-xs font-medium text-muted-foreground uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Values Section */}
          <div>
            <h2 className="text-3xl font-semibold mb-8">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, idx) => {
                const Icon = value.icon
                return (
                  <div key={idx} className="bg-card/50 border-2 border-primary/30 rounded-xl p-8 hover:border-accent transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-background" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                        <p className="text-muted-foreground">{value.description}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* NEW UNIQUE SECTION 1: Leadership & Advisory Board */}
          <div className="bg-gradient-to-b from-card/40 to-background border-2 border-primary/20 rounded-3xl p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
                <Users className="w-3.5 h-3.5" /> Leadership Team
              </div>
              <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Meet the Visionaries Behind NovaTech</h2>
              <p className="text-muted-foreground text-lg">
                Engineers, architects, and researchers dedicated to transforming digital infrastructure for global enterprises.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, idx) => (
                <div 
                  key={idx} 
                  className="bg-background/60 border border-slate-800 hover:border-accent/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                        {member.initials}
                      </div>
                      <div className="flex gap-2 text-slate-400 group-hover:text-accent transition-colors">
                        <Linkedin className="w-4 h-4 cursor-pointer hover:text-white" />
                        <Twitter className="w-4 h-4 cursor-pointer hover:text-white" />
                        <Github className="w-4 h-4 cursor-pointer hover:text-white" />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-accent mb-3">{member.role}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                      {member.bio}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/60">
                    {member.expertise.map((exp, eidx) => (
                      <span key={eidx} className="text-[10px] font-medium bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NEW UNIQUE SECTION 2: Global Infrastructure & Edge Hub Telemetry */}
          <div className="bg-card/30 border-2 border-accent/20 rounded-3xl p-8 lg:p-12 relative">
            <div className="grid lg:grid-cols-3 gap-12 items-center">
              <div className="lg:col-span-1 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider">
                  <Globe2 className="w-3.5 h-3.5" /> Edge Telemetry
                </div>
                <h2 className="text-3xl font-semibold leading-tight">
                  Global Cloud Architecture & Data Nodes
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Engineered with sub-millisecond edge routing, distributed caching, and zero-trust security layers across 40+ countries.
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    "SOC2 Type II Certified",
                    "ISO 27001 Enterprise Compliance",
                    "GDPR & HIPAA Ready Infrastructure",
                  ].map((cert, cidx) => (
                    <div key={cidx} className="flex items-center gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
                {globalNodes.map((node, nidx) => (
                  <div key={nidx} className="p-6 rounded-2xl bg-background/50 border border-slate-800 hover:border-primary/50 transition">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-accent animate-ping"></div>
                        <span className="text-xs font-bold text-accent uppercase tracking-wider">{node.status}</span>
                      </div>
                      <span className="text-xs font-mono text-slate-400">Load: {node.load}</span>
                    </div>

                    <h4 className="text-lg font-bold text-foreground mb-4">{node.location}</h4>

                    <div className="grid grid-cols-2 gap-2 text-xs pt-3 border-t border-slate-800">
                      <div>
                        <span className="text-slate-400 block">Avg Latency</span>
                        <span className="font-bold text-primary text-sm">{node.latency}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Node Uptime</span>
                        <span className="font-bold text-accent text-sm">{node.uptime}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </section>
      </div>

      <Footer />
    </main>
  )
}

