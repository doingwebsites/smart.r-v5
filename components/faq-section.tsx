"use client"

import { useEffect, useRef } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How does Smart.R AI work?",
    answer: "Smart.R AI analyzes resumes against your job requirements, scoring candidates on experience, skills, and potential fit. It learns from your hiring decisions to get smarter over time, surfacing the best matches automatically.",
  },
  {
    question: "Can I import candidates from other platforms?",
    answer: "Yes! Smart.R integrates with LinkedIn, Indeed, Greenhouse, Lever, and most major job boards. You can also bulk-import candidates via CSV or connect your careers page directly.",
  },
  {
    question: "How long does it take to get started?",
    answer: "Most teams are up and running in under 15 minutes. Import your existing candidates, customize your pipeline stages, and you&apos;re ready to hire. No IT department required.",
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. Smart.R is SOC 2 Type II certified, GDPR compliant, and uses enterprise-grade encryption for all data. We never share your candidate data with third parties.",
  },
  {
    question: "Can I customize the hiring pipeline?",
    answer: "Completely. Create unlimited stages, add custom fields, set up automation triggers, and design workflows that match exactly how your team operates. No two pipelines need to look the same.",
  },
  {
    question: "What support do you offer?",
    answer: "Free plans get access to our community and help center. Pro plans include priority email and chat support. Enterprise customers get a dedicated success manager and custom onboarding.",
  },
]

export function FAQSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in", "fade-in", "slide-in-from-bottom-4")
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="faq" className="py-24 px-6 bg-neutral-50/50" ref={sectionRef}>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-4">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 tracking-tight text-balance">
            Questions? Answers.
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white rounded-xl border border-neutral-200 px-6 data-[state=open]:shadow-sm transition-shadow"
            >
              <AccordionTrigger className="text-left text-base font-medium text-neutral-900 hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-neutral-600 pb-5 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
