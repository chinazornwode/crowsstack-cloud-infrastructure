"use client"

import Link from "next/link"
import * as React from "react"
import { usePathname } from "next/navigation"

// Floating Navbar with hero-aware expansion using IntersectionObserver
export default function Navbar() {
  const pathname = usePathname()
  const [expanded, setExpanded] = React.useState(true)

  React.useEffect(() => {
    // Observe hero visibility; when hero is visible, nav is expanded
    const hero = document.getElementById("hero")
    if (!hero) {
      setExpanded(false)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setExpanded(entry.isIntersecting)
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.01 },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [pathname])

  return (
    <header role="banner" aria-label="Main navigation" className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <nav
        className={`pointer-events-auto mx-auto mt-3 md:mt-4 max-w-6xl transition-all duration-300`}
        aria-label="Primary"
      >
        <div
          className={`mx-3 md:mx-4 rounded-t-2xl shadow-2xl border border-white/10 bg-black/30 backdrop-blur-xl transition-all duration-300 ${
            expanded ? "py-4 md:py-5 px-4 md:px-6" : "py-2 md:py-2.5 px-3 md:px-4"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-semibold tracking-tight">CrowsStack</span>
            </Link>

            <ul className="hidden md:flex items-center gap-6">
              <li>
                <Link className="hover:underline" href="/services">
                  Services
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/infrastructure">
                  Infrastructure
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/portal">
                  Portal
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/about-contact">
                  About & Contact
                </Link>
              </li>
            </ul>

            <div className="flex items-center gap-3">
              <Link href="/portal" className="text-sm rounded-full px-3 py-2 bg-white/20 hover:bg-white/25 transition">
                Sign in
              </Link>
              <Link
                href="/services"
                className="hidden sm:inline-block text-sm rounded-full px-3 py-2 bg-white/20 hover:bg-white/25 transition"
              >
                Get started
              </Link>
            </div>
          </div>

          {/* Mobile menu */}
          <div className="mt-3 md:hidden">
            <ul className="flex items-center justify-between text-sm">
              <li>
                <Link className="hover:underline" href="/services">
                  Services
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/infrastructure">
                  Infra
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/portal">
                  Portal
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/about-contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
