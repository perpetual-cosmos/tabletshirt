'use client'

import React from 'react'

interface TechnicalSpecOverlayProps {
  spec1Ref: React.RefObject<HTMLDivElement>
  spec2Ref: React.RefObject<HTMLDivElement>
  spec3Ref: React.RefObject<HTMLDivElement>
}

export function TechnicalSpecOverlay({
  spec1Ref,
  spec2Ref,
  spec3Ref,
}: TechnicalSpecOverlayProps) {
  return (
    <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-6 md:p-12 lg:p-16">
      {/* MILESTONE 1 (0% - 20% Scroll) - THE FORM FACTOR */}
      <div
        ref={spec1Ref}
        className="absolute top-28 left-6 md:left-16 lg:left-24 max-w-md pointer-events-none opacity-0 transition-all duration-300"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-neutral-400 font-semibold">
            SPECIFICATION / 01
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight mb-4 leading-tight">
          Ultra-Compact Architecture
        </h2>
        <div className="border-l border-white/20 pl-4 py-1">
          <p className="text-xs md:text-sm font-mono text-neutral-300 leading-relaxed">
            <span className="text-white font-semibold block mb-1">
              Dimensions: 5cm x 5cm | Weight: 40g
            </span>
            Vacuum-sealed for maximum space efficiency in travel packs.
          </p>
        </div>
      </div>

      {/* MILESTONE 2 (40% - 60% Scroll) - THE TRANSFORMATION */}
      <div
        ref={spec2Ref}
        className="absolute top-1/2 right-6 md:right-16 lg:right-24 -translate-y-1/2 max-w-md text-right pointer-events-none opacity-0 transition-all duration-300"
      >
        <div className="flex items-center justify-end gap-3 mb-2">
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-blue-400 font-semibold">
            ACTIVATION / HYDRA-EXPANSION
          </span>
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight mb-4 leading-tight">
          Rapid Deployment
        </h2>
        <div className="border-r border-blue-400/40 pr-4 py-1">
          <p className="text-xs md:text-sm font-mono text-neutral-300 leading-relaxed">
            Submerge in water for 3 seconds. The structural bonds release instantly, deploying the full garment without compromising fabric integrity.
          </p>
        </div>
      </div>

      {/* MILESTONE 3 (80% - 100% Scroll) - THE FINAL PRODUCT */}
      <div
        ref={spec3Ref}
        className="absolute bottom-32 left-6 md:left-16 lg:left-24 max-w-lg pointer-events-none opacity-0 transition-all duration-300"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-emerald-400 font-semibold">
            MATERIAL / COMPOSITION
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight mb-4 leading-tight">
          100% Premium Organic Cotton
        </h2>
        <div className="border-l border-emerald-400/40 pl-4 py-1">
          <p className="text-xs md:text-sm font-mono text-neutral-300 leading-relaxed">
            Breathable, durable, and naturally wrinkle-resistant after expansion. Engineered for immediate wear.
          </p>
        </div>
      </div>
    </div>
  )
}
