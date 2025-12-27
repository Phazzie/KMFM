"use client"
import { motion } from "framer-motion"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface QuirkyRadioGroupProps {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  helperText?: string
  className?: string
}

export default function QuirkyRadioGroup({
  label,
  name,
  value,
  onChange,
  options,
  helperText,
  className,
}: QuirkyRadioGroupProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <Label className="text-lg font-medium text-white">{label}</Label>
      <RadioGroup value={value} onValueChange={onChange} className="space-y-2">
        {options.map((option, index) => (
          <motion.div
            key={option.value}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            whileHover={{ scale: 1.02 }}
            className={cn(
              "flex items-center space-x-3 p-3 rounded-lg transition-all",
              value === option.value
                ? "bg-gradient-to-r from-purple-900/80 to-fuchsia-900/80 border border-purple-500"
                : "bg-black/30 border border-purple-500/30 hover:bg-black/40",
            )}
          >
            <RadioGroupItem
              value={option.value}
              id={`${name}-${option.value}`}
              className="text-pink-500 border-purple-400"
            />
            <Label
              htmlFor={`${name}-${option.value}`}
              className={cn(
                "text-base font-medium cursor-pointer",
                value === option.value ? "text-white" : "text-gray-300",
              )}
            >
              {option.label}
            </Label>
          </motion.div>
        ))}
      </RadioGroup>
      {helperText && <p className="text-sm text-purple-300 italic">{helperText}</p>}
    </div>
  )
}
