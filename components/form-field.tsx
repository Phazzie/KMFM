"use client"

import type React from "react"

import { useState, type ReactNode } from "react"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"

interface FieldProps {
  type: "input" | "textarea" | "radio"
  name: string
  label: string
  helperText?: string
  icon?: ReactNode
  options?: { value: string; label: string }[]
}

interface FormFieldProps {
  field: FieldProps
  value: string
  onChange: (name: string, value: string) => void
  index: number
}

export default function FormField({ field, value, onChange, index }: FormFieldProps) {
  const [isFocused, setIsFocused] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e.target.name, e.target.value)
  }

  const handleRadioChange = (value: string) => {
    onChange(field.name, value)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="space-y-2"
    >
      <div className="flex items-center gap-2">
        {field.icon && <span>{field.icon}</span>}
        <Label htmlFor={field.name} className="text-lg font-medium text-white">
          {field.label}
        </Label>
      </div>

      {field.type === "input" && (
        <motion.div
          animate={isFocused ? { scale: 1.01 } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative"
        >
          <Input
            id={field.name}
            name={field.name}
            value={value}
            onChange={handleInputChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-sky transition-all"
          />
          <motion.div
            className="absolute inset-0 rounded-md -z-10"
            animate={
              isFocused
                ? {
                    boxShadow: "0 0 15px 2px rgba(186, 225, 255, 0.3)",
                  }
                : {
                    boxShadow: "0 0 0px 0px rgba(186, 225, 255, 0)",
                  }
            }
          />
        </motion.div>
      )}

      {field.type === "textarea" && (
        <motion.div
          animate={isFocused ? { scale: 1.01 } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative"
        >
          <Textarea
            id={field.name}
            name={field.name}
            value={value}
            onChange={handleInputChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-sky transition-all min-h-[120px]"
          />
          <motion.div
            className="absolute inset-0 rounded-md -z-10"
            animate={
              isFocused
                ? {
                    boxShadow: "0 0 15px 2px rgba(186, 225, 255, 0.3)",
                  }
                : {
                    boxShadow: "0 0 0px 0px rgba(186, 225, 255, 0)",
                  }
            }
          />
        </motion.div>
      )}

      {field.type === "radio" && field.options && (
        <RadioGroup value={value} onValueChange={(value) => handleRadioChange(value)} className="space-y-2">
          {field.options.map((option, optionIndex) => (
            <motion.div
              key={option.value}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: optionIndex * 0.1, duration: 0.3 }}
              whileHover={{ scale: 1.02 }}
              className={cn(
                "flex items-center space-x-3 p-3 rounded-lg transition-all",
                value === option.value
                  ? "bg-white/20 border border-white/30 backdrop-blur-md"
                  : "bg-white/10 border border-white/20 hover:bg-white/15",
              )}
            >
              <RadioGroupItem
                value={option.value}
                id={`${field.name}-${option.value}`}
                className="text-sky border-white/50"
              />
              <Label
                htmlFor={`${field.name}-${option.value}`}
                className={cn(
                  "text-base font-medium cursor-pointer",
                  value === option.value ? "text-white" : "text-white/80",
                )}
              >
                {option.label}
              </Label>
            </motion.div>
          ))}
        </RadioGroup>
      )}

      {field.helperText && <p className="text-sm text-white/70 italic">{field.helperText}</p>}
    </motion.div>
  )
}
