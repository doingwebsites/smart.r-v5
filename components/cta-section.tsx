"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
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
    <section className="py-32 px-6" ref={sectionRef}>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-semibold text-neutral-900 tracking-tight leading-tight text-balance">
          Start hiring smarter in just 5 minutes.
        </h2>
        <p className="mt-6 text-lg text-neutral-500 max-w-xl mx-auto">
          Join thousands of recruiting teams who&apos;ve already made the switch to faster, cleaner hiring.
        </p>
        <div className="mt-10">
          <Button size="lg" className="bg-neutral-900 text-white hover:bg-neutral-800 rounded-full px-8 h-12 text-base">
            Get started free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
