'use client'

import React from 'react'

interface EmergingNarrativeOverlayProps {
  phase1Ref: React.RefObject<HTMLDivElement>
  phase2Ref: React.RefObject<HTMLDivElement>
  phase3Ref: React.RefObject<HTMLDivElement>
  phase4Ref: React.RefObject<HTMLDivElement>
  isDesktop: boolean
}

export function EmergingNarrativeOverlay({
  phase1Ref,
  phase2Ref,
  phase3Ref,
  phase4Ref,
  isDesktop,
}: EmergingNarrativeOverlayProps) {
  const textColorClass = isDesktop ? 'text-neutral-900' : 'text-white'
  const subtextColorClass = isDesktop ? 'text-neutral-700' : 'text-neutral-300'
  const overlineColorClass = isDesktop ? 'text-neutral-800' : 'text-neutral-400'
  const borderLineClass = isDesktop ? 'border-neutral-900/30' : 'border-white/30'

  return (
    <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-6 md:p-12 lg:p-16">
      {/* PHASE 1: THE HOOK (0% - 25% SCROLL) */}
      <div
        ref={phase1Ref}
        className="absolute bottom-28 left-6 md:left-16 lg:left-24 max-w-xl pointer-events-none opacity-0 transition-all duration-300"
      >
        <span className={`text-xs md:text-sm font-mono tracking-[0.3em] uppercase ${overlineColorClass} mb-2 block font-semibold`}>
          PHASE 01 / THE FORM FACTOR
        </span>
        <h1 className={`text-4xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight ${textColorClass} mb-3 leading-[1.05]`}>
          Meet the Pocket-Sized Wardrobe.
        </h1>
        <p className={`text-sm md:text-base font-mono ${subtextColorClass} leading-relaxed max-w-md`}>
          5x5cm. 40 grams. Vacuum-sealed to revolutionize the way you pack.
        </p>
      </div>

      {/* PHASE 2: THE MAGIC (25% - 50% SCROLL) */}
      <div
        ref={phase2Ref}
        className="absolute top-1/3 left-6 md:left-16 lg:left-24 max-w-xl pointer-events-none opacity-0 transition-all duration-300"
      >
        <span className="text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-blue-600 dark:text-blue-400 mb-2 block font-semibold">
          PHASE 02 / HYDRA-ACTIVATION
        </span>
        <h2 className={`text-4xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight ${textColorClass} mb-3 leading-none`}>
          Just Add Water.
        </h2>
        <p className={`text-sm md:text-base font-mono ${subtextColorClass} leading-relaxed max-w-md`}>
          Hydro-activation releases the structural bonds in under 3 seconds.
        </p>
      </div>

      {/* PHASE 3: THE TRANSFORMATION (50% - 75% SCROLL) */}
      <div
        ref={phase3Ref}
        className="absolute top-1/2 right-6 md:right-16 lg:right-24 -translate-y-1/2 max-w-lg text-right pointer-events-none opacity-0 transition-all duration-300"
      >
        <span className="text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-emerald-600 dark:text-emerald-400 mb-2 block font-semibold">
          PHASE 03 / TECHNICAL SPECIFICATION
        </span>
        <h2 className={`text-3xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight ${textColorClass} mb-3 leading-tight`}>
          Instant Expansion. <br />
          Zero Compromise.
        </h2>
        <div className={`border-r ${borderLineClass} pr-4 py-1 inline-block text-right`}>
          <p className={`text-xs md:text-sm font-mono ${subtextColorClass} leading-relaxed max-w-md`}>
            Engineered with 100% Premium Organic Cotton. Breathable, ultra-soft, and naturally wrinkle-resistant.
          </p>
        </div>
      </div>

      {/* PHASE 4: THE FINAL PRODUCT (75% - 100% SCROLL) */}
      <div
        ref={phase4Ref}
        className="absolute top-24 left-1/2 -translate-x-1/2 text-center max-w-3xl pointer-events-none opacity-0 transition-all duration-300"
      >
        <span className="text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-amber-600 dark:text-amber-400 mb-2 block font-semibold">
          PHASE 04 / UNLIMITED FREEDOM
        </span>
        <h2 className={`text-4xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight ${textColorClass} leading-none mb-3`}>
          Ready to Wear. Anywhere.
        </h2>
        <p className={`text-xs md:text-sm font-mono ${subtextColorClass} tracking-widest uppercase`}>
          100% ORGANIC COTTON | PRE-SHRUNK | ICHAN KALA ART
        </p>
      </div>
    </div>
  )
}
