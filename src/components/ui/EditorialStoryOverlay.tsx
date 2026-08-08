'use client'

import React from 'react'
import { ChevronDown } from 'lucide-react'

interface EditorialStoryOverlayProps {
  heroRef?: React.RefObject<HTMLDivElement>
  m1Ref: React.RefObject<HTMLDivElement>
  m2Ref: React.RefObject<HTMLDivElement>
  m3Ref: React.RefObject<HTMLDivElement>
  m4Ref: React.RefObject<HTMLDivElement>
  isDesktop: boolean
}

export function EditorialStoryOverlay({
  heroRef,
  m1Ref,
  m2Ref,
  m3Ref,
  m4Ref,
  isDesktop,
}: EditorialStoryOverlayProps) {
  // Complimented high-contrast stark white text palette with heavy dark drop-shadows for 100% card-less readability over #8C8D8A & #111111
  const titleColor = 'text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.95)] font-black'
  const titleAccentColor = 'text-neutral-300 font-extrabold drop-shadow-[0_10px_30px_rgba(0,0,0,0.95)]'
  const overlineColor = 'text-white font-bold font-mono tracking-[0.3em] uppercase drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]'
  const bodyColor = 'text-white font-medium text-sm md:text-lg leading-relaxed drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]'

  return (
    <div className="absolute inset-0 z-50 pointer-events-none flex flex-col justify-between p-6 md:p-14 lg:p-20 overflow-hidden">
      {/* --- HERO SECTION PUNCHY STATEMENT (0% - 14% SCROLL) --- */}
      <div
        ref={heroRef}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-[calc(100%-3rem)] max-w-4xl pointer-events-none opacity-100 transition-opacity duration-150 z-50 px-4 md:px-0"
      >
        <span className={`${overlineColor} text-xs md:text-sm mb-3 block`}>
          TABLETTSHIRT™ / THE HYDRO-COMPRESSED WARDROBE
        </span>
        <h1 className={`text-6xl md:text-8xl lg:text-[7.5rem] font-display ${titleColor} leading-[0.9] mb-4`}>
          Compress. Carry. <br />
          <span className={titleAccentColor}>Unfold.</span>
        </h1>
        <p className={`${bodyColor} max-w-xl mx-auto mb-6`}>
          The future of ultra-portable apparel. 100% organic cotton hydro-compressed into a 5cm tablet.
        </p>

        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/90 text-white text-xs font-mono font-bold uppercase tracking-widest border border-white/30 shadow-2xl animate-bounce">
          <span>SCROLL TO UNWRAP</span>
          <ChevronDown size={14} />
        </div>
      </div>

      {/* --- MILESTONE 1: THE SPACE-SAVING BENEFIT (14% - 36% SCROLL) --- */}
      <div
        ref={m1Ref}
        className="absolute bottom-28 left-6 right-6 md:right-auto md:left-16 lg:left-24 max-w-2xl pointer-events-none opacity-0 transition-opacity duration-150 z-50"
      >
        <span className={`${overlineColor} text-xs md:text-sm mb-2 block`}>
          01 / FORM FACTOR & SPACE
        </span>
        <h2 className={`text-5xl md:text-8xl lg:text-9xl font-display ${titleColor} leading-[0.95] mb-3`}>
          Zero Bulk. <br />
          <span className={titleAccentColor}>Infinite Possibilities.</span>
        </h2>
        <p className={`${bodyColor} max-w-lg`}>
          The size of a coin, the utility of a full wardrobe. Vacuum-compressed to 5x5cm, this t-shirt slides into your pocket, backpack, or carry-on.
        </p>
      </div>

      {/* --- MILESTONE 2: THE MECHANISM (36% - 60% SCROLL) --- */}
      <div
        ref={m2Ref}
        className="absolute top-1/3 left-6 right-6 md:right-auto md:left-16 lg:left-24 max-w-2xl pointer-events-none opacity-0 transition-opacity duration-150 z-50"
      >
        <span className={`${overlineColor} text-xs md:text-sm mb-2 block`}>
          02 / HYDRO-ACTIVATED EXPANSION
        </span>
        <h2 className={`text-5xl md:text-8xl lg:text-9xl font-display ${titleColor} leading-[0.95] mb-3`}>
          Just Add Water.
        </h2>
        <p className={`${bodyColor} max-w-lg`}>
          Submerge in water for 3 seconds. Eco-friendly compression bonds dissolve instantly, allowing 100% organic cotton to unspool effortlessly.
        </p>
      </div>

      {/* --- MILESTONE 3: REAL-WORLD USE CASES (60% - 82% SCROLL) --- */}
      <div
        ref={m3Ref}
        className="absolute top-1/2 left-6 right-6 md:left-auto md:right-16 lg:right-24 -translate-y-1/2 max-w-2xl text-left md:text-right pointer-events-none opacity-0 transition-opacity duration-150 z-50"
      >
        <span className={`${overlineColor} text-xs md:text-sm mb-2 block`}>
          03 / REAL-WORLD UTILITY
        </span>
        <h2 className={`text-4xl md:text-7xl lg:text-8xl font-display ${titleColor} leading-[0.95] mb-3`}>
          Built for the Unexpected.
        </h2>
        <p className={`${bodyColor} max-w-lg ml-auto mb-2`}>
          Ideal for dry-bags at the waterpark, emergency glovebox spares, theme parks, or packing ultra-light for weekend backpacking.
        </p>
        <div className={`flex flex-wrap gap-2 justify-start md:justify-end text-[11px] font-mono ${overlineColor} uppercase tracking-wider`}>
          <span>WATERPARKS</span> • <span>GLOVEBOX</span> • <span>BACKPACKING</span>
        </div>
      </div>

      {/* --- MILESTONE 4: THE FINAL PRODUCT (82% - 100% SCROLL) --- */}
      <div
        ref={m4Ref}
        className="absolute top-24 md:top-28 left-6 right-6 md:left-auto md:right-16 lg:right-24 max-w-2xl text-left md:text-right pointer-events-none opacity-0 transition-opacity duration-150 z-50"
      >
        <span className={`${overlineColor} text-xs md:text-sm mb-2 block`}>
          04 / PREMIUM GARMENT
        </span>
        <h2 className={`text-4xl md:text-7xl lg:text-8xl font-display ${titleColor} leading-[0.95] mb-3`}>
          Premium Comfort, <br />
          <span className={titleAccentColor}>Instantly.</span>
        </h2>
        <p className={`${bodyColor} max-w-lg ml-auto mb-2`}>
          100% Organic, breathable cotton. Unfolds completely wrinkle-free and ready to wear immediately.
        </p>
        <div className={`flex flex-wrap gap-2 justify-start md:justify-end text-[11px] font-mono ${overlineColor} uppercase tracking-wider`}>
          <span>100% ORGANIC</span> • <span>WRINKLE-FREE</span> • <span>READY TO WEAR</span>
        </div>
      </div>
    </div>
  )
}
