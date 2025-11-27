"use client"

import type React from "react"

import { motion } from "framer-motion"

type Props = {
  children?: React.ReactNode
  delay?: number
}

/**
 * AnimatedContent (React Bits-like)
 * Simple reveal animation for headings/paragraphs with staggerable delay.
 */
export default function AnimatedContent({ children, delay = 0 }: Props) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  )
}
