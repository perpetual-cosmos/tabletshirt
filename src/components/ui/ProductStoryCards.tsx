'use client'

import React from 'react'
import { Sparkles, Droplets, ShieldCheck, Feather, Wind } from 'lucide-react'

interface ProductStoryCardsProps {
  card1Ref: React.RefObject<HTMLDivElement>
  card2Ref: React.RefObject<HTMLDivElement>
  card3Ref: React.RefObject<HTMLDivElement>
}

export function ProductStoryCards({
  card1Ref,
  card2Ref,
  card3Ref,
}: ProductStoryCardsProps) {
  return (
    <div className="absolute inset-0 z-25 pointer-events-none flex flex-col justify-between p-6 md:p-12 lg:p-16">
      {/* --- STORY CARD 01: FORM FACTOR (LEFT SIDE - 12% to 28% SCROLL) --- */}
      <div
        ref={card1Ref}
        className="absolute top-1/4 left-4 md:left-12 lg:left-20 max-w-sm pointer-events-auto opacity-0 transition-all duration-300 z-30"
      >
        <div className="backdrop-blur-xl bg-black/60 border border-white/20 p-6 rounded-2xl shadow-2xl text-white hover:border-white/40 transition-all">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <Feather size={14} />
            </div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-blue-400 font-semibold">
              01 / ULTRA-COMPACT FORM FACTOR
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold font-display tracking-tight text-white mb-2 leading-snug">
            Engineered for Mobility.
          </h3>

          <p className="text-xs text-neutral-300 leading-relaxed mb-4">
            Under 950 PSI of precision pressure, long-staple organic cotton fibers are hydro-compressed into a 5cm x 5cm spill-proof tablet. Fits effortlessly into jacket pockets, EDC pouches, or travel bags.
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/10">
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-mono text-neutral-300">
              950 PSI PRESSURE
            </span>
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-mono text-neutral-300">
              40 GRAMS
            </span>
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-mono text-neutral-300">
              VACUUM SEALED
            </span>
          </div>
        </div>
      </div>

      {/* --- STORY CARD 02: HYDRO-EXPANSION (RIGHT SIDE - 42% to 62% SCROLL) --- */}
      <div
        ref={card2Ref}
        className="absolute top-1/2 right-4 md:right-12 lg:right-20 -translate-y-1/2 max-w-sm pointer-events-auto opacity-0 transition-all duration-300 z-30"
      >
        <div className="backdrop-blur-xl bg-black/60 border border-white/20 p-6 rounded-2xl shadow-2xl text-white hover:border-white/40 transition-all">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Droplets size={14} />
            </div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-emerald-400 font-semibold">
              02 / HYDRA-EXPANSION ACTIVATION
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold font-display tracking-tight text-white mb-2 leading-snug">
            Instant Unwrapping System.
          </h3>

          <p className="text-xs text-neutral-300 leading-relaxed mb-4">
            Submerge in 50ml of clean water for 3 seconds. Watch as water releases the structural compressed bonds, instantly expanding into a soft, full-sized garment without breaking a single organic thread.
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/10">
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-[10px] font-mono text-emerald-300 border border-emerald-500/30">
              3-SECOND ACTIVATION
            </span>
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-mono text-neutral-300">
              50ML WATER
            </span>
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-mono text-neutral-300">
              ZERO CHEMICALS
            </span>
          </div>
        </div>
      </div>

      {/* --- STORY CARD 03: CRAFTSMANSHIP & HERITAGE (LEFT SIDE - 75% to 92% SCROLL) --- */}
      <div
        ref={card3Ref}
        className="absolute bottom-28 left-4 md:left-12 lg:left-20 max-w-sm pointer-events-auto opacity-0 transition-all duration-300 z-30"
      >
        <div className="backdrop-blur-xl bg-black/60 border border-white/20 p-6 rounded-2xl shadow-2xl text-white hover:border-white/40 transition-all">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Sparkles size={14} />
            </div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-amber-400 font-semibold">
              03 / CRAFTSMANSHIP & HERITAGE
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold font-display tracking-tight text-white mb-2 leading-snug">
            240 GSM Organic Cotton & Silk Road Art.
          </h3>

          <p className="text-xs text-neutral-300 leading-relaxed mb-4">
            Pre-shrunk, breathable, and naturally wrinkle-resistant after expansion. Features an exclusive watercolor architectural illustration depicting the ancient Silk Road minarets of Khiva, Uzbekistan.
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/10">
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-mono text-neutral-300">
              240 GSM HEAVYWEIGHT
            </span>
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-mono text-neutral-300">
              SILK ROAD HERITAGE
            </span>
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-mono text-neutral-300">
              READY TO WEAR
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
