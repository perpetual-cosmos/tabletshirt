'use client'

import React from 'react'
import { ArrowDown } from 'lucide-react'

interface HeroTitleProps {
  scrollProgress: number
}

export function HeroTitle({ scrollProgress }: HeroTitleProps) {
  const opacity = Math.max(0, 1 - scrollProgress * 2.8)
  const translateY = scrollProgress * -120

  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-between py-28 px-4 pointer-events-none z-10 transition-opacity duration-300"
      style={{ opacity, transform: `translateY(${translateY}px)` }}
    >
      {/* Top Tagline */}
      <div className="text-center pt-8">
        <span className="text-xs font-mono tracking-[0.3em] uppercase text-neutral-400 font-semibold block mb-2">
          INTRODUCING TABLETTSHIRT™ 01
        </span>
      </div>

      {/* Massive Stark Hero Typography */}
      <div className="w-full max-w-7xl mx-auto text-center my-auto relative select-none">
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-extrabold tracking-tighter uppercase font-display leading-[0.85] text-white">
          THE POCKET-SIZED
          <br />
          <span className="text-stroke-light tracking-normal opacity-80">WARDROBE.</span>
        </h1>
        <p className="mt-6 text-sm sm:text-base font-sans text-neutral-300 max-w-md mx-auto font-normal tracking-wide leading-relaxed">
          100% Organic cotton compressed into a shrink-wrapped tablet.
          Add water to expand into a full-size luxury t-shirt.
        </p>
      </div>

      {/* Scroll Callout */}
      <div className="flex flex-col items-center gap-2 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-neutral-400 uppercase">
          <span>SCROLL TO UNWRAP & EXPAND</span>
        </div>
        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center animate-bounce text-white">
          <ArrowDown size={14} />
        </div>
      </div>
    </div>
  )
}
