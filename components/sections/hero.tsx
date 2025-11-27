"use client"

import { motion } from "framer-motion"
import Iridescence from "@/components/visuals/iridescence"
import AnimatedContent from "@/components/visuals/animated-content"
import Link from "next/link"

export default function Hero() {
  return (
    <section id="hero" aria-label="CrowsStack Hero" className="relative min-h-[70vh] md:min-h-[80vh] flex items-center">
      {/* Iridescence background layer */}
      <Iridescence className="absolute inset-0 -z-10" />

      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <AnimatedContent delay={0.05}>
              <h1 className="text-4xl md:text-6xl font-semibold leading-tight">CrowsStack</h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl">
                A mini cloud built for engineers. Faster IP leasing, predictable instances, and APIs that just work.
              </p>
            </AnimatedContent>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link href="/services" className="rounded-full px-5 py-3 bg-white/20 hover:bg-white/25 transition">
                Explore Services
              </Link>
              <Link href="/portal" className="rounded-full px-5 py-3 bg-white/10 hover:bg-white/15 transition">
                Go to Portal
              </Link>
            </motion.div>
          </div>

          {/* Visuals area */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-xl p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <h3 className="font-medium">Provision in seconds</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Bring instances online quickly, attach IPs, and ship. Use REST or Terraform.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="rounded-2xl border border-white/10 p-3 bg-white/5">
                  <p className="text-xs text-muted-foreground">IPv4/IPv6 Leasing</p>
                </div>
                <div className="rounded-2xl border border-white/10 p-3 bg-white/5">
                  <p className="text-xs text-muted-foreground">Multi-region</p>
                </div>
                <div className="rounded-2xl border border-white/10 p-3 bg-white/5">
                  <p className="text-xs text-muted-foreground">Isolation</p>
                </div>
                <div className="rounded-2xl border border-white/10 p-3 bg-white/5">
                  <p className="text-xs text-muted-foreground">Low latency</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
