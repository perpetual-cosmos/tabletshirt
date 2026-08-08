'use client'

import React from 'react'
import { Droplet, Sparkles, Compass, Wind } from 'lucide-react'

interface ScrollStoryNarrativeProps {
  scrollProgress: number
}

export function ScrollStoryNarrative({ scrollProgress }: ScrollStoryNarrativeProps) {
  const showTransformationCard = scrollProgress > 0.25 && scrollProgress < 0.65
  const showDetailsCard = scrollProgress > 0.65

  return (
    <div className="relative w-full pointer-events-none z-20">
      {/* Spacer for Hero Section */}
      <section className="h-screen w-full flex items-center justify-center pointer-events-none" />

      {/* --- SCROLL EVENT 1: TRANSFORMATION STORY CARD --- */}
      <section className="min-h-screen w-full flex items-center justify-start px-6 md:px-20 pointer-events-none relative">
        <div
          className={`max-w-lg p-8 rounded-2xl glass-card border border-white/20 shadow-2xl transition-all duration-700 pointer-events-auto ${
            showTransformationCard
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-12 scale-95'
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <Droplet className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-blue-400 font-bold block">
                01 / HYDRO-EXPANSION
              </span>
              <h3 className="text-xl font-bold font-display text-white">
                Instant Unwrapping Mechanism
              </h3>
            </div>
          </div>

          <p className="text-sm text-neutral-300 leading-relaxed mb-6">
            Under 950 PSI of precision pressure, long-staple organic cotton fibers are compressed into a compact, spill-proof tablet. Submerge in 50ml of clean water to initiate immediate expansion without breaking a single thread.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-neutral-400" />
              <span className="font-mono text-neutral-200">3-Second Activation</span>
            </div>
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-neutral-400" />
              <span className="font-mono text-neutral-200">Wrinkle-Free Weave</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- SCROLL EVENT 2: ARCHITECTURAL DETAILS STORY CARD --- */}
      <section id="specifications" className="min-h-screen w-full flex items-center justify-end px-6 md:px-20 pointer-events-none relative">
        <div
          className={`max-w-md p-8 rounded-2xl glass-card border border-white/20 shadow-2xl transition-all duration-700 pointer-events-auto ${
            showDetailsCard
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-12 scale-95'
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-400 font-bold block">
                02 / ARCHITECTURAL ARTWORK
              </span>
              <h3 className="text-xl font-bold font-display text-white">
                The Legend of Khiva
              </h3>
            </div>
          </div>

          <p className="text-sm text-neutral-300 leading-relaxed mb-6">
            Emblazoned across the chest is a hand-painted watercolor depiction of the ancient UNESCO World Heritage minarets of Khiva, Uzbekistan. Pigmented with eco-safe mineral inks that never fade after washing.
          </p>

          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-neutral-400">GSM Weight</span>
              <span className="font-bold text-white font-mono">240 Heavyweight Cotton</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-neutral-400">Compressed Size</span>
              <span className="font-bold text-white font-mono">75mm x 60mm x 15mm</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-neutral-400">Packaging</span>
              <span className="font-bold text-white font-mono">100% Recyclable Shrink-Wrap</span>
            </div>
          </div>
        </div>
      </section>

      {/* Final Scroll Buffer */}
      <section className="h-[60vh] w-full flex flex-col items-center justify-center text-center px-4 pointer-events-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold font-display uppercase tracking-tight text-white mb-4">
          READY FOR YOUR NEXT JOURNEY?
        </h2>
        <p className="text-sm text-neutral-400 max-w-lg mb-8 font-sans">
          Each unit comes pre-sealed in waterproof foil, engineered to stay fresh for up to 10 years in your bag, car, or pocket.
        </p>
      </section>
    </div>
  )
}
