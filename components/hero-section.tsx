"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import { useEffect, useRef } from "react"

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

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

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center" ref={heroRef}>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-neutral-900 tracking-tight leading-[1.1] text-balance">
          Hire smarter in minutes
        </h1>
        <p className="mt-6 text-lg md:text-xl text-neutral-500 max-w-2xl mx-auto leading-relaxed text-pretty">
          The AI-powered recruiting platform that takes you from sourcing to signing. Clean, fast, built for modern teams.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="bg-neutral-900 text-white hover:bg-neutral-800 rounded-full px-8 h-12 text-base">
            Start for free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="ghost" size="lg" className="text-neutral-600 hover:text-neutral-900 rounded-full px-6 h-12 text-base">
            <Play className="mr-2 h-4 w-4 fill-current" />
            See a demo pipeline
          </Button>
        </div>
      </div>

      {/* Abstract minimal decoration */}
      <div className="absolute top-20 left-1/4 w-72 h-72 bg-gradient-to-br from-blue-50 to-transparent rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-gradient-to-tl from-amber-50 to-transparent rounded-full blur-3xl opacity-40 pointer-events-none" />
    </section>
  )
}
