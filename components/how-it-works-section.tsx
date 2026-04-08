"use client"

import { useEffect, useRef } from "react"

const steps = [
  {
    number: "01",
    title: "Connect your sources",
    description: "Import candidates from job boards, LinkedIn, or your own career page in one click.",
  },
  {
    number: "02",
    title: "Let AI do the screening",
    description: "Smart.R AI reviews resumes, ranks candidates, and highlights the best matches automatically.",
  },
  {
    number: "03",
    title: "Build your pipeline",
    description: "Drag and drop candidates through custom stages. Collaborate with your team in real-time.",
  },
  {
    number: "04",
    title: "Close faster",
    description: "Automate scheduling, send offers, and track everything from source to signature.",
  },
]

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll(".step-item")
            items.forEach((item, index) => {
              setTimeout(() => {
                item.classList.add("animate-in", "fade-in", "slide-in-from-left-4")
                item.classList.remove("opacity-0")
              }, index * 150)
            })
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
    <section className="py-24 px-6" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-4">How it works</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 tracking-tight text-balance">
            From open role to offer letter
          </h2>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-neutral-200" />

          <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-x-16 lg:gap-y-20">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`step-item opacity-0 relative ${index % 2 === 1 ? "lg:mt-32" : ""}`}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-14 h-14 bg-neutral-900 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{step.number}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">{step.title}</h3>
                    <p className="text-neutral-500 leading-relaxed max-w-sm">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
