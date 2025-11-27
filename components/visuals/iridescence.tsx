"use client"

import * as React from "react"
import { motion, useAnimation, useMotionValue, useTransform } from "framer-motion"

type Props = {
  className?: string
}

/**
 * Iridescence background (React Bits-inspired)
 * - Animated multi-stop gradient with parallax drift.
 * - Lightweight, pure CSS + small framer-motion transforms.
 * - No external images; renders smoothly over dark backgrounds.
 */
export default function Iridescence({ className = "" }: Props) {
  const controls = useAnimation()
  const t = useMotionValue(0)

  // Create subtle offset motion for gradient "hotspots"
  const tx = useTransform(t, [0, 1], ["-10%", "10%"])
  const ty = useTransform(t, [0, 1], ["-8%", "8%"])

  React.useEffect(() => {
    let mounted = true
    async function loop() {
      while (mounted) {
        await controls.start({ opacity: [0.9, 1, 0.9], transition: { duration: 6, repeat: 0 } })
        await controls.start({ opacity: 1, transition: { duration: 2 } })
      }
    }
    loop()
    let dir = 1
    const id = setInterval(() => {
      t.set(dir > 0 ? 1 : 0)
      dir *= -1
    }, 5000)
    return () => {
      mounted = false
      clearInterval(id)
    }
  }, [controls, t])

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden ${className}`}
      style={{
        background:
          "radial-gradient(60% 60% at 20% 20%, rgba(168, 85, 247, 0.25) 0%, rgba(0,0,0,0) 60%), radial-gradient(60% 60% at 80% 30%, rgba(34, 211, 238, 0.18) 0%, rgba(0,0,0,0) 60%), radial-gradient(50% 50% at 50% 80%, rgba(236, 72, 153, 0.18) 0%, rgba(0,0,0,0) 60%)",
        maskImage: "radial-gradient(120% 120% at 50% 50%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0) 100%)",
      }}
    >
      {/* A soft noise/blur layer for depth */}
      <motion.div animate={controls} style={{ translateX: tx, translateY: ty }} className="absolute inset-0">
        <div
          className="absolute -inset-[20%] blur-3xl opacity-40"
          style={{
            background:
              "conic-gradient(from 0deg at 50% 50%, rgba(168,85,247,.25), rgba(34,211,238,.25), rgba(236,72,153,.25), rgba(168,85,247,.25))",
          }}
        />
      </motion.div>

      {/* Subtle grid to add a futuristic feel */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          color: "white",
        }}
      />
    </div>
  )
}
