"use client"

import { useEffect, useRef } from "react"
import { Users, Sparkles, LayoutGrid, BarChart3, Zap, FileText } from "lucide-react"

const showcases = [
  {
    icon: LayoutGrid,
    title: "Drag & Drop Pipeline",
    description: "Visual hiring boards that adapt to your workflow. Move candidates with a click.",
  },
  {
    icon: Sparkles,
    title: "AI Candidate Matching",
    description: "Smart scoring that surfaces top talent from thousands of applicants instantly.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Real-time feedback, shared notes, and seamless handoffs between hiring managers.",
  },
  {
    icon: Zap,
    title: "Automated Outreach",
    description: "Personalized sequences that engage candidates at scale without losing the human touch.",
  },
  {
    icon: BarChart3,
    title: "Hiring Analytics",
    description: "Track time-to-hire, source effectiveness, and pipeline health in one dashboard.",
  },
  {
    icon: FileText,
    title: "Smart Reports",
    description: "Generate compliance-ready reports and insights with a single click.",
  },
]

export function ShowcaseSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".showcase-card")
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add("animate-in", "fade-in", "slide-in-from-bottom-4")
                card.classList.remove("opacity-0")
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
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-4">What you can build</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 tracking-tight text-balance">
            Everything you need to hire better
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {showcases.map((item, index) => (
            <div
              key={index}
              className="showcase-card opacity-0 group p-8 bg-white rounded-2xl border border-neutral-100 hover:border-neutral-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-neutral-900 group-hover:text-white transition-colors duration-300">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">{item.title}</h3>
              <p className="text-neutral-500 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
