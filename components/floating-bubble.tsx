"use client"

import { motion } from "framer-motion"

interface FloatingBubbleProps {
  size: number
  x: number
  delay: number
  color: string
}

export default function FloatingBubble({ size, x, delay, color }: FloatingBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 1000, x: `${x}vw` }}
      animate={{
        opacity: [0, 0.5, 0.2, 0],
        y: -200,
        x: `calc(${x}vw + ${Math.sin(x) * 50}px)`,
      }}
      transition={{
        duration: 15 + Math.random() * 10,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        repeatDelay: Math.random() * 5,
        ease: "easeInOut",
      }}
      className="fixed pointer-events-none z-0"
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        boxShadow: `0 0 20px ${color.replace("0.3", "0.15")}`,
        bottom: -100,
      }}
    />
  )
}
