"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

interface GlitchTextProps {
  children: React.ReactNode
  className?: string
}

export default function GlitchText({ children, className }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    // Initial glitch
    setTimeout(() => {
      setIsGlitching(true)
      setTimeout(() => setIsGlitching(false), 200)
    }, 500)

    // Random glitches
    const interval = setInterval(() => {
      const shouldGlitch = Math.random() > 0.7
      if (shouldGlitch) {
        setIsGlitching(true)
        setTimeout(() => setIsGlitching(false), 200)
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={cn("relative", className)}>
      <div className={cn("relative", isGlitching ? "glitch" : "")}>
        {children}
        {isGlitching && (
          <>
            <div className="absolute inset-0 text-pink-500 glitch-1">{children}</div>
            <div className="absolute inset-0 text-cyan-500 glitch-2">{children}</div>
          </>
        )}
      </div>
    </div>
  )
}
