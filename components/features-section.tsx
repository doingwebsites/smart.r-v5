"use client"

import { useEffect, useRef } from "react"
import { Brain, GitBranch, Bell, Shield, Globe, Palette } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Smart.R AI",
    description: "Your AI recruiting assistant that screens, scores, and summarizes candidates so you can focus on relationships.",
  },
  {
    icon: GitBranch,
    title: "Custom Pipelines",
    description: "Design workflows that match how your team actually hires. No two processes are the same.",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description: "Get alerted when candidates match your criteria or when actions need your attention.",
  },
  {
    icon: Shield,
    title: "Built-in Compliance",
    description: "EEOC tracking, audit trails, and data privacy baked in from day one.",
  },
  {
    icon: Globe,
    title: "Career Page Builder",
    description: "Launch a branded careers site that attracts talent and feeds directly into your pipeline.",
  },
  {
    icon: Palette,
    title: "Your Brand, Everywhere",
    description: "Custom email templates, offer letters, and candidate portals that feel like you.",
  },
]

export function FeaturesSection() {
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
    <section id="features" className="py-24 px-6 bg-neutral-50/50" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-4">Features</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 tracking-tight text-balance">
            Tools that work as hard as you do
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-neutral-900 group-hover:text-white transition-colors duration-300">
                  <feature.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-neutral-900 mb-1">{feature.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
