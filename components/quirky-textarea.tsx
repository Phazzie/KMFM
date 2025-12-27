"use client"

import type React from "react"

import { useState, type ReactNode } from "react"
import { motion } from "framer-motion"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface QuirkyTextareaProps {
  label: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  helperText?: string
  icon?: ReactNode
  className?: string
}

export default function QuirkyTextarea({
  label,
  name,
  value,
  onChange,
  helperText,
  icon,
  className,
}: QuirkyTextareaProps) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center gap-2">
        {icon && <span>{icon}</span>}
        <Label htmlFor={name} className="text-lg font-medium text-white">
          {label}
        </Label>
      </div>
      <motion.div
        animate={isFocused ? { scale: 1.01 } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative"
      >
        <Textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="bg-black/40 border-purple-500/50 text-white placeholder:text-gray-400 focus:border-pink-500 transition-all min-h-[120px]"
        />
        <motion.div
          className="absolute inset-0 rounded-md -z-10"
          animate={
            isFocused
              ? {
                  boxShadow: "0 0 15px 2px rgba(236, 72, 153, 0.3)",
                }
              : {
                  boxShadow: "0 0 0px 0px rgba(236, 72, 153, 0)",
                }
          }
        />
      </motion.div>
      {helperText && <p className="text-sm text-purple-300 italic">{helperText}</p>}
    </div>
  )
}
