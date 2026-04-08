"use client"

import { useEffect, useRef } from "react"

export function ProductMockupSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in", "fade-in", "zoom-in-95")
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
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-4">The Dashboard</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 tracking-tight text-balance">
            Clean, fast, and built for focus
          </h2>
        </div>

        {/* Main Dashboard Mockup */}
        <div className="relative rounded-3xl border border-neutral-200 bg-white shadow-2xl shadow-neutral-200/50 overflow-hidden">
          {/* Window Chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-100 bg-neutral-50">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="px-4 py-1 bg-white rounded-lg text-xs text-neutral-400 border border-neutral-100">
                app.smartr.io/pipeline
              </div>
            </div>
            <div className="w-16" />
          </div>

          {/* App Content */}
          <div className="flex min-h-[500px]">
            {/* Sidebar */}
            <div className="w-56 border-r border-neutral-100 p-4 hidden md:block">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 bg-neutral-900 rounded-lg flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">S</span>
                </div>
                <span className="font-semibold text-neutral-900">Smart.R</span>
              </div>
              <nav className="space-y-1">
                {["Dashboard", "Pipeline", "Candidates", "Jobs", "Reports", "Settings"].map((item, i) => (
                  <div
                    key={item}
                    className={`px-3 py-2 rounded-lg text-sm ${
                      i === 1 ? "bg-neutral-100 text-neutral-900 font-medium" : "text-neutral-500 hover:text-neutral-900"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900">Senior Product Designer</h3>
                  <p className="text-sm text-neutral-500">Remote • Full-time • 24 candidates</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs font-medium">Active</div>
                </div>
              </div>

              {/* Pipeline Columns */}
              <div className="grid grid-cols-4 gap-4">
                {[
                  { name: "Applied", count: 12, color: "bg-neutral-100" },
                  { name: "Screening", count: 6, color: "bg-blue-50" },
                  { name: "Interview", count: 4, color: "bg-amber-50" },
                  { name: "Offer", count: 2, color: "bg-green-50" },
                ].map((column) => (
                  <div key={column.name} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-neutral-700">{column.name}</span>
                      <span className="text-xs text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">{column.count}</span>
                    </div>
                    {/* Candidate Cards */}
                    <div className="space-y-2">
                      {[...Array(Math.min(column.count, 3))].map((_, i) => (
                        <div key={i} className={`p-3 rounded-xl ${column.color} border border-transparent hover:border-neutral-200 transition-colors`}>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neutral-300 to-neutral-400" />
                            <div>
                              <div className="text-sm font-medium text-neutral-900">Candidate {i + 1}</div>
                              <div className="text-xs text-neutral-500">Design Lead</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 flex-1 bg-white rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-neutral-400 rounded-full" 
                                style={{ width: `${70 + Math.random() * 25}%` }}
                              />
                            </div>
                            <span className="text-xs text-neutral-500">{Math.floor(70 + Math.random() * 25)}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* AI Feature Highlight */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-neutral-200 bg-white p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-100 to-violet-50 rounded-xl flex items-center justify-center">
                <span className="text-lg">✨</span>
              </div>
              <h3 className="text-lg font-semibold text-neutral-900">Smart.R AI Summary</h3>
            </div>
            <div className="space-y-3 text-sm text-neutral-600">
              <p className="p-3 bg-neutral-50 rounded-lg">{'"Sarah has 8+ years in product design with strong leadership experience at fast-growing startups. Her portfolio shows systems thinking and a collaborative approach."'}</p>
              <div className="flex flex-wrap gap-2">
                {["Systems Design", "Leadership", "Figma Expert", "Remote-friendly"].map((tag) => (
                  <span key={tag} className="px-2.5 py-1 bg-violet-50 text-violet-700 rounded-full text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl flex items-center justify-center">
                <span className="text-lg">📊</span>
              </div>
              <h3 className="text-lg font-semibold text-neutral-900">Pipeline Health</h3>
            </div>
            <div className="space-y-4">
              {[
                { label: "Time to hire", value: "18 days", trend: "↓ 23%" },
                { label: "Interview rate", value: "34%", trend: "↑ 8%" },
                { label: "Offer acceptance", value: "91%", trend: "↑ 12%" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between">
                  <span className="text-sm text-neutral-500">{stat.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-neutral-900">{stat.value}</span>
                    <span className="text-xs text-green-600 font-medium">{stat.trend}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
