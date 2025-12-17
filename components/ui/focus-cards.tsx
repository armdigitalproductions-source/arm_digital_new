"use client"
import { useState } from "react"
import type React from "react"

import { cn } from "@/lib/utils"

interface Card {
  title: string
  src: string
  content: React.ReactNode
}

interface FocusCardsProps {
  cards: Card[]
}

export function FocusCards({ cards }: FocusCardsProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className="group relative"
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Glow effect on hover */}
          <div
            className={cn(
              "absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#2EC4D4]/20 to-[#2EC4D4]/5 opacity-0 blur-xl transition-all duration-500",
              hoveredIndex === index && "opacity-100",
            )}
          />

          {/* Card container */}
          <div className="relative h-full rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-[#2EC4D4]/40 hover:shadow-[0_0_30px_rgba(46,196,212,0.15)]">
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={card.src || "/placeholder.svg"}
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black  via-black/50 to-transparent" />

              {/* Title overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white text-balance">{card.title}</h3>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">{card.content}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
