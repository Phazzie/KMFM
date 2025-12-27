"use client"

import { motion } from "framer-motion"

export default function CompassLoader() {
  return (
    <div className="flex flex-col items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className="relative w-16 h-16"
      >
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#FFB3BA" strokeWidth="2" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="#BAFFE9" strokeWidth="2" strokeDasharray="10 5" />
          <path d="M50 10 L55 50 L50 90 L45 50 Z" fill="#BADFFF" />
          <path d="M10 50 L50 45 L90 50 L50 55 Z" fill="#FFDFBA" />
          <circle cx="50" cy="50" r="5" fill="#BAFFBA" />
        </svg>
      </motion.div>
      <p className="mt-4 text-pastel-blue font-medium">Setting sail...</p>
    </div>
  )
}
