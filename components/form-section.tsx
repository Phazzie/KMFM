"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface FormSectionProps {
  title: string
  icon: ReactNode
  children: ReactNode
  className?: string
}

export default function FormSection({ title, icon, children, className }: FormSectionProps) {
  return (
    <motion.div
      className={cn(
        "relative bg-black/30 backdrop-blur-md rounded-xl p-6 md:p-8 border border-purple-500/30 shadow-xl",
        className,
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute -top-5 -left-5 bg-gradient-to-br from-purple-900 to-fuchsia-800 p-3 rounded-xl shadow-lg">
        {icon}
      </div>
      <div className="ml-4 mb-6">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white mt-2">{title}</h2>
        <div className="h-1 w-20 bg-gradient-to-r from-pink-500 to-orange-500 mt-2 rounded-full"></div>
      </div>
      {children}
    </motion.div>
  )
}
