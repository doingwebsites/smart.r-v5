"use client"

import { useEffect, useRef } from "react"

const testimonials = [
  {
    quote: "We cut our time-to-hire by 40% in the first month. The AI screening alone saved our team 20 hours a week.",
    author: "Sarah Chen",
    role: "Head of People",
    company: "Flowbase",
  },
  {
    quote: "Finally, an ATS that doesn&apos;t feel like enterprise software from 2005. Clean, fast, and actually enjoyable to use.",
    author: "Marcus Williams",
    role: "Recruiting Lead",
    company: "Catalyst",
  },
  {
    quote: "The pipeline visualization changed how we collaborate. Everyone on the team knows exactly where candidates stand.",
    author: "Emily Rodriguez",
    role: "VP Talent",
    company: "Quantum",
  },
]

const logos = [
  "Flowbase",
  "Catalyst",
  "Quantum",
  "Vertex",
  "Nimbus",
  "Arcadia",
]

export function SocialProofSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll(".testimonial-card")
            items.forEach((item, index) => {
              setTimeout(() => {
                item.classList.add("animate-in", "fade-in", "slide-in-from-bottom-4")
                item.classList.remove("opacity-0")
              }, index * 100)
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
    <section className="py-24 px-6 bg-neutral-50/50" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        {/* Logos */}
        <div className="text-center mb-20">
          <p className="text-sm text-neutral-400 mb-8">Trusted by recruiting teams at</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {logos.map((logo) => (
              <div key={logo} className="text-lg font-semibold text-neutral-300 hover:text-neutral-400 transition-colors">
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card opacity-0 p-8 bg-white rounded-2xl border border-neutral-100"
            >
              <p className="text-neutral-700 leading-relaxed mb-6">{`"${testimonial.quote}"`}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300" />
                <div>
                  <p className="text-sm font-semibold text-neutral-900">{testimonial.author}</p>
                  <p className="text-xs text-neutral-500">{testimonial.role}, {testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "50K+", label: "Candidates hired" },
            { value: "2,000+", label: "Recruiting teams" },
            { value: "40%", label: "Faster hiring" },
            { value: "4.9/5", label: "Customer rating" },
          ].map((stat, index) => (
            <div key={index}>
              <p className="text-3xl md:text-4xl font-semibold text-neutral-900 mb-1">{stat.value}</p>
              <p className="text-sm text-neutral-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
