"use client"

import { Github, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-700/50 bg-slate-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Description */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-xs font-semibold text-primary-foreground">NT</span>
              </div>
              <span className="font-semibold text-foreground">NovaTech</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              NovaTech builds intelligent digital solutions using AI, cloud, automation, and modern technology.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-primary transition" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="/about" className="hover:text-primary transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-primary transition">
                  Solutions
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-primary transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Solutions</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="/services" className="hover:text-primary transition">
                  AI & Automation
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-primary transition">
                  SaaS Solutions
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-primary transition">
                  Cloud Solutions
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-primary transition">
                  Data Intelligence
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-primary transition">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Insights
                </a>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </footer>
  )
}
