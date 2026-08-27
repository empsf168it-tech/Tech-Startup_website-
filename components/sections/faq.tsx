"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "Is my data safe with NovaTech?",
      answer:
        "Yes. We implement enterprise-grade encryption, role-based access control, and maintain SOC 2 & ISO compliance. Your data is fully encrypted at rest and in transit.",
    },
    {
      question: "Does NovaTech slow down our existing systems?",
      answer:
        "No. Our AI and cloud modules are lightweight and performance-optimized. Customers report zero latency impact with fast API response speeds.",
    },
    {
      question: "How fast is the setup?",
      answer:
        "Setup takes just 2-4 hours for most organizations. Our technical team guides your integration so your business can start automating and scaling immediately.",
    },
    {
      question: "Do you support hybrid and multi-cloud environments?",
      answer:
        "Absolutely. NovaTech works seamlessly with AWS, Azure, Google Cloud, and private data infrastructures.",
    },
    {
      question: "Are your solutions compliant with global standards?",
      answer:
        "Yes. We build with enterprise compliance standards including SOC 2, ISO 27001, GDPR, and HIPAA.",
    },
  ]

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-balance neon-text-glow">Common Questions</h2>
          <p className="text-lg text-slate-400">Quick answers about NovaTech solutions</p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-lg glassmorphism glow-border overflow-hidden"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-700/20 transition cursor-pointer">
                <h3 className="text-lg font-semibold text-foreground text-left">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 border-t border-slate-700/50 text-slate-400 pt-6">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
