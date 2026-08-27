'use client'

import React, { useState } from "react"
import { Sparkles, Mail, Send, MapPin, Phone, Clock, Globe, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ContactPreview from '@/components/contact-preview'
import Footer from '@/components/sections/footer'
import Link from 'next/link'

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', company: '', message: '' })
    alert('Message sent! We\'ll get back to you soon.')
  }

  const contactInfo = [
    {
      icon: Mail,
      label: 'Sales & Partnerships',
      value: 'sales@novatech.com',
      link: 'mailto:sales@novatech.com'
    },
    {
      icon: Mail,
      label: 'Technical Support',
      value: 'support@novatech.com',
      link: 'mailto:support@novatech.com'
    },
    {
      icon: Mail,
      label: 'General Inquiries',
      value: 'info@novatech.com',
      link: 'mailto:info@novatech.com'
    },
  ]

  const globalOffices = [
    {
      city: 'Miami HQ',
      region: 'North America',
      address: '99 SW 8th St, Miami, FL 33130',
      phone: '+1 (305) 555-0192',
      hours: 'Mon - Fri: 8:00 AM - 6:00 PM EST',
      timezone: 'UTC-5 (EST)',
    },
    {
      city: 'London Hub',
      region: 'Europe & UK',
      address: '120 Bishopsgate, London EC2N 4DQ',
      phone: '+44 20 7946 0912',
      hours: 'Mon - Fri: 8:30 AM - 5:30 PM GMT',
      timezone: 'UTC+0 (GMT)',
    },
    {
      city: 'Singapore Hub',
      region: 'Asia Pacific',
      address: '1 Marina Boulevard, Singapore 018989',
      phone: '+65 6789 0123',
      hours: 'Mon - Fri: 9:00 AM - 6:00 PM SGT',
      timezone: 'UTC+8 (SGT)',
    },
  ]

  const faqs = [
    {
      question: 'How quickly can NovaTech integrate with our existing infrastructure?',
      answer: 'Our average enterprise setup takes under 15 minutes via REST/GraphQL APIs and SDKs. Our solution engineering team will assist with data mapping and SSO configuration.',
      category: 'Onboarding',
    },
    {
      question: 'What uptime SLA does NovaTech guarantee for enterprise accounts?',
      answer: 'We provide a guaranteed 99.99% uptime SLA backed by multi-region edge deployment nodes and real-time automated failover systems.',
      category: 'Reliability',
    },
    {
      question: 'Is my company data encrypted and compliant with international standards?',
      answer: 'Yes, all data in transit and at rest is protected with AES-256 and TLS 1.3 encryption. We are SOC2 Type II, ISO 27001, GDPR, and HIPAA compliant.',
      category: 'Security',
    },
    {
      question: 'Can we request custom solution builds or bespoke AI model fine-tuning?',
      answer: 'Absolutely. Our advisory and technology teams partner with enterprise clients to build tailored workflow bots, fine-tuned LLM agents, and custom cloud architectures.',
      category: 'Customization',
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
                <span className="text-sm font-medium">Get In Touch</span>
              </div>

              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-semibold text-balance leading-tight neon-text-glow">
                  Contact <span className="text-accent">NovaTech Team.</span>
                </h1>
               
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Have a project in mind or want to learn more about our solutions? Reach out to our technology team today.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href="#contact-form">
                  <Button
                    size="lg"
                    className="bg-white text-black hover:bg-white/90 font-semibold rounded-full px-8 "
                  >
                    Send Message
                  </Button>
                </a>
                <Link href="/services">
                  <Button
                    size="lg"
                    className="border-2 border-accent bg-transparent rounded-full px-8 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:bg-primary/90 h-10 has-[>svg]:px-4 bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg cursor-pointer"
                  >
                    Explore Solutions
                  </Button>
                </Link>
              </div>

              <div className="text-sm text-muted-foreground">99 SW 8th St, Miami, FL 33130</div>
            </div>

            <div className="hidden lg:flex flex-col items-center gap-8">
              <div className="w-full">
                <ContactPreview />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Content Body */}
      <div className="relative z-10 py-16">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          <div>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon
                return (
                  <a
                    key={idx}
                    href={info.link}
                    className="bg-card/50 border-2 border-primary/30 rounded-xl p-8 text-center hover:border-accent transition-colors group"
                  >
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-background" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{info.label}</h3>
                    <p className="text-accent hover:text-primary transition-colors">{info.value}</p>
                  </a>
                )
              })}
            </div>

            {/* Contact Form */}
            <div id="contact-form" className="max-w-2xl mx-auto scroll-mt-24">
              <div className="bg-card/50 border-2 border-primary/30 rounded-2xl p-8">
                <h2 className="text-2xl font-semibold mb-8 text-center">Send us a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm text-foreground mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-background/50 border-2 border-primary/30 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm text-foreground mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-background/50 border-2 border-primary/30 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm text-foreground mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background/50 border-2 border-primary/30 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                      placeholder="Your Company"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-background/50 border-2 border-primary/30 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                      placeholder="Tell us about your project or technology needs..."
                    ></textarea>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-accent text-background font-semibold rounded-full py-3 hover:shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* NEW UNIQUE SECTION 1: Global Regional Offices Grid */}
          <div className="bg-gradient-to-b from-card/40 to-background border-2 border-primary/20 rounded-3xl p-8 lg:p-12">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
                <Globe className="w-3.5 h-3.5" /> Global Presence
              </div>
              <h2 className="text-3xl lg:text-4xl font-semibold mb-4">Our Innovation Hubs & Offices</h2>
              <p className="text-muted-foreground text-lg">
                Visit our technology innovation centers or schedule an in-person workshop with our engineering team.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {globalOffices.map((office, oidx) => (
                <div 
                  key={oidx}
                  className="bg-background/60 border border-slate-800 hover:border-accent rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-1 rounded-full border border-accent/20">
                        {office.region}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{office.timezone}</span>
                    </div>

                    <h3 className="text-2xl font-bold text-foreground mb-4">{office.city}</h3>

                    <div className="space-y-3 text-xs text-slate-300 mb-6">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{office.address}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-accent shrink-0" />
                        <span>{office.phone}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{office.hours}</span>
                      </div>
                    </div>
                  </div>

                  <a 
                    href="#contact-form"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 text-xs font-semibold text-accent bg-accent/10 border border-accent/30 rounded-xl hover:bg-accent hover:text-background transition-colors"
                  >
                    Schedule Office Meeting
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* NEW UNIQUE SECTION 2: Frequently Asked Questions (FAQ) Accordion */}
          <div className="bg-card/30 border-2 border-accent/20 rounded-3xl p-8 lg:p-12 max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
                <HelpCircle className="w-3.5 h-3.5" /> Quick Answers
              </div>
              <h2 className="text-3xl font-semibold mb-3">Frequently Asked Questions</h2>
              <p className="text-muted-foreground text-lg">Everything you need to know about partnering with NovaTech.</p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, fidx) => {
                const isOpen = openFaq === fidx
                return (
                  <div 
                    key={fidx}
                    className="bg-background/50 border border-slate-800 rounded-2xl overflow-hidden transition"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : fidx)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-foreground hover:text-accent transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold text-accent bg-accent/10 px-2.5 py-0.5 rounded-full border border-accent/20">
                          {faq.category}
                        </span>
                        <span className="text-base">{faq.question}</span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-accent shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-2 text-sm text-muted-foreground border-t border-slate-800/60 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

        </section>
      </div>

      <Footer />
    </main>
  )
}

