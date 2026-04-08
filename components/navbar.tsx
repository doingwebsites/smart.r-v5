"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-md border-b border-neutral-100" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-neutral-900 rounded-lg flex items-center justify-center">
            <span className="text-white font-semibold text-sm">S</span>
          </div>
          <span className="font-semibold text-neutral-900 text-lg">Smart.R</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
            Features
          </Link>
          <Link href="#pricing" className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
            Pricing
          </Link>
          <Link href="#faq" className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
            FAQ
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" className="text-neutral-600 hover:text-neutral-900">
            Log in
          </Button>
          <Button size="sm" className="bg-neutral-900 text-white hover:bg-neutral-800 rounded-full px-5">
            Get Started
          </Button>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-neutral-100 px-6 py-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <Link href="#features" className="block text-sm text-neutral-600 hover:text-neutral-900">
            Features
          </Link>
          <Link href="#pricing" className="block text-sm text-neutral-600 hover:text-neutral-900">
            Pricing
          </Link>
          <Link href="#faq" className="block text-sm text-neutral-600 hover:text-neutral-900">
            FAQ
          </Link>
          <div className="pt-4 border-t border-neutral-100 space-y-2">
            <Button variant="ghost" size="sm" className="w-full justify-start text-neutral-600">
              Log in
            </Button>
            <Button size="sm" className="w-full bg-neutral-900 text-white hover:bg-neutral-800 rounded-full">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
