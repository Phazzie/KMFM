"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import {
  Anchor,
  Compass,
  Ship,
  Map,
  Waves,
  LifeBuoy,
  Shell,
  Whale,
  Sailboat,
  Send,
  Lighthouse,
  Seashore,
  Palmtree,
} from "./nautical-icons"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import FormField from "./form-field"
import FloatingBubble from "./floating-bubble"
import CompassLoader from "./compass-loader"

export default function KMFMForm() {
  const { toast } = useToast()
  const formRef = useRef<HTMLFormElement>(null)
  const [formData, setFormData] = useState({
    urgency: "",
    deadline: "",
    location: "",
    problemType: "",
    problemDetails: "",
    pastAttempts: "",
    hasPlan: "",
    planDetails: "",
    planTiming: "",
    backupPlan: "",
    patternQuestion: "",
    assistanceType: "",
    requestDetails: "",
    timeline: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showCompass, setShowCompass] = useState(false)

  // Generate random bubbles
  const bubbles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 20,
    x: Math.random() * 100,
    delay: Math.random() * 5,
  }))

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setShowCompass(true)

    try {
      // Send the form data to our API route
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: "Request received.",
          description: "I'll get to it when I get to it.",
          duration: 5000,
        })
      } else {
        toast({
          title: "Something went wrong.",
          description: "Try again or just text me directly.",
          variant: "destructive",
          duration: 5000,
        })
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      toast({
        title: "Connection error.",
        description: "Try again or just text me directly.",
        variant: "destructive",
        duration: 5000,
      })
    } finally {
      setIsSubmitting(false)
      setShowCompass(false)
    }
  }

  const sections = [
    {
      id: "current-situation",
      title: "The Current Situation",
      icon: <Waves className="h-8 w-8 text-mint" />,
      color: "from-lavender-100 to-mint-100",
      accent: "border-mint/50",
      fields: [
        {
          type: "radio",
          name: "urgency",
          label: "Okay, How Big is the Fire?",
          options: [
            { value: "emergency", label: "Actual emergency - Need help within hours" },
            { value: "urgent", label: "Pretty urgent - Need help within 24 hours" },
            { value: "medium", label: "Medium urgency - A few days is fine" },
            { value: "planning", label: "Just planning ahead for once" },
          ],
        },
        {
          type: "input",
          name: "deadline",
          label: "What's the exact deadline? When do you need this by?",
          helperText: "Give me an actual date, not 'ASAP' or 'immediately'.",
          icon: <Lighthouse className="h-5 w-5 text-coral" />,
        },
        {
          type: "input",
          name: "location",
          label: "Where in the world are you now? (Address/Cross-streets)",
          helperText: "Be specific. I don't have GPS tracking on you (thankfully).",
          icon: <Map className="h-5 w-5 text-mint" />,
        },
      ],
    },
    {
      id: "problem",
      title: "The Problem",
      icon: <Ship className="h-8 w-8 text-coral" />,
      color: "from-coral-100 to-peach-100",
      accent: "border-coral/50",
      fields: [
        {
          type: "radio",
          name: "problemType",
          label: "Pick your poison: What kind of mess is it this time?",
          options: [
            { value: "hotel", label: "Hotel situation (shocking)" },
            { value: "transportation", label: "Transportation troubles" },
            { value: "money", label: "Money matters" },
            { value: "health", label: "Health/medical issue" },
            { value: "other", label: "Something new and exciting" },
          ],
        },
        {
          type: "textarea",
          name: "problemDetails",
          label: "Lay it on me. Give me the specifics – assume I know nothing.",
          helperText: "What exactly happened, when did it start, who's involved, and what's the current status?",
          icon: <Anchor className="h-5 w-5 text-sky" />,
        },
        {
          type: "textarea",
          name: "pastAttempts",
          label: "What have you already tried? Let's avoid reruns and square wheels.",
          helperText: "List ALL the things you've attempted before coming to me. Even the obvious ones.",
          icon: <Sailboat className="h-5 w-5 text-peach" />,
        },
      ],
    },
    {
      id: "future-finesse",
      title: "Future Finesse",
      icon: <Compass className="h-8 w-8 text-lavender" />,
      color: "from-sky-100 to-lavender-100",
      accent: "border-lavender/50",
      fields: [
        {
          type: "radio",
          name: "hasPlan",
          label: "How are you going to pay for the room tomorrow at 11am? Do you have a plan? Like, an actual one?",
          options: [
            { value: "yes", label: "Yes, there's a plan (allegedly)" },
            { value: "no", label: "No, was hoping you'd conjure one" },
          ],
        },
        {
          type: "textarea",
          name: "planDetails",
          label: "Okay, spill it. What is this alleged plan? ('Figure it out' doesn't count.)",
          icon: <Compass className="h-5 w-5 text-lavender" />,
        },
        {
          type: "textarea",
          name: "planTiming",
          label:
            "So regarding this plan... Why didn't you do that today? And if it failed before, what miracle makes it work now?",
          helperText: "Be honest. Spare me the usual song and dance.",
          icon: <Lighthouse className="h-5 w-5 text-coral" />,
        },
        {
          type: "textarea",
          name: "backupPlan",
          label: "And what's the backup? Your Plan B when this plan hits a snag?",
          helperText: "'Ask you again' is not a backup plan.",
          icon: <LifeBuoy className="h-5 w-5 text-peach" />,
        },
        {
          type: "textarea",
          name: "patternQuestion",
          label: "Real talk: How is this situation different from the last time we did this dance? What's changed?",
          helperText: "What's going to prevent this from happening again next week?",
          icon: <Seashore className="h-5 w-5 text-lavender" />,
        },
      ],
    },
    {
      id: "request",
      title: "The Request",
      icon: <Shell className="h-8 w-8 text-mint" />,
      color: "from-mint-100 to-sky-100",
      accent: "border-mint/50",
      fields: [
        {
          type: "radio",
          name: "assistanceType",
          label: "What exactly do you need from me this time?",
          options: [
            { value: "financial", label: "Financial assistance (be ready to specify amount)" },
            { value: "transportation", label: "Transportation help" },
            { value: "contact", label: "Someone to contact/call on your behalf" },
            { value: "information", label: "Information or advice" },
            { value: "other", label: "Something else entirely" },
          ],
        },
        {
          type: "textarea",
          name: "requestDetails",
          label: "Break it down in detail. What exactly are you asking for?",
          helperText: "Specific amounts, exact services, precise information. The works.",
          icon: <Whale className="h-5 w-5 text-sky" />,
        },
        {
          type: "textarea",
          name: "timeline",
          label: "By when do you need this assistance?",
          helperText: "Timeline with actual times/dates, not 'now' or 'soon' or 'whenever'.",
          icon: <Palmtree className="h-5 w-5 text-mint" />,
        },
      ],
    },
  ]

  return (
    <div className="container mx-auto py-8 px-4 md:px-6 relative z-10">
      {/* Floating bubbles */}
      {bubbles.map((bubble) => (
        <FloatingBubble
          key={bubble.id}
          size={bubble.size}
          x={bubble.x}
          delay={bubble.delay}
          color={
            bubble.id % 5 === 0
              ? "rgba(255, 179, 186, 0.3)"
              : bubble.id % 5 === 1
                ? "rgba(255, 223, 186, 0.3)"
                : bubble.id % 5 === 2
                  ? "rgba(186, 255, 201, 0.3)"
                  : bubble.id % 5 === 3
                    ? "rgba(186, 225, 255, 0.3)"
                    : "rgba(186, 186, 255, 0.3)"
          }
        />
      ))}

      <motion.div ref={formRef} className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12 text-center relative"
        >
          <div className="relative inline-block">
            <h1 className="font-display text-6xl md:text-7xl font-bold text-white mb-4 tracking-tight relative z-10 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
              KMFM Assistance
            </h1>
            <div className="absolute -inset-1 bg-gradient-to-r from-sky via-lavender to-coral opacity-30 blur-lg -z-10 rounded-full"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="relative inline-block mx-auto"
          >
            <p className="text-xl text-peach font-medium italic">
              Alright, KMFM. Let's try this again. Fill out the form. All of it. My crystal ball is in the shop.
            </p>
            <div className="h-1 w-32 bg-gradient-to-r from-sky to-mint mt-2 rounded-full mx-auto"></div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-sm text-sky mt-4"
          >
            The more detail now, the less I have to drag out of you later.
          </motion.p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-10">
          {sections.map((section, sectionIndex) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, x: sectionIndex % 2 === 0 ? -50 : 50, rotate: sectionIndex % 2 === 0 ? -1 : 1 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + sectionIndex * 0.1 }}
              className={cn(
                "relative bg-white/10 backdrop-blur-md rounded-xl border shadow-xl overflow-hidden transform",
                section.accent,
              )}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${section.color} opacity-50`}></div>

              <div className="p-6 flex items-center gap-4 border-b border-white/20">
                <div className="bg-white/20 p-3 rounded-xl shadow-lg border border-white/30 backdrop-blur-md">
                  {section.icon}
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white">{section.title}</h2>
              </div>

              <div className="p-6 space-y-6">
                {section.fields.map((field, index) => (
                  <FormField
                    key={field.name}
                    field={field}
                    value={formData[field.name as keyof typeof formData]}
                    onChange={handleChange}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex justify-center mt-12 relative"
          >
            <Button
              type="submit"
              disabled={isSubmitting}
              className="relative overflow-hidden group bg-gradient-to-r from-sky to-mint hover:from-sky/80 hover:to-mint/80 text-white font-bold text-lg py-6 px-10 rounded-xl shadow-lg transition-all duration-300 ease-out hover:scale-105 disabled:opacity-70 disabled:hover:scale-100"
            >
              <span className="relative z-10 flex items-center gap-2">
                {isSubmitting ? (
                  "Setting Sail..."
                ) : (
                  <>
                    Send Request & Cross Fingers
                    <Send className="h-5 w-5" />
                  </>
                )}
              </span>
              <span className="absolute inset-0 h-full w-full bg-gradient-to-r from-sky/80 to-mint/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></span>
              <span className="absolute -inset-px rounded-xl border border-white/20 group-hover:border-white/40 transition-colors"></span>
            </Button>

            {/* Compass loader overlay */}
            {showCompass && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl backdrop-blur-sm">
                <CompassLoader />
              </div>
            )}
          </motion.div>
        </form>
      </motion.div>
    </div>
  )
}
