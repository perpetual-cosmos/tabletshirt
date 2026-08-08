'use client'

import React from 'react'

interface ScrollTextOverlayProps {
  scrollProgress: number
}

export function ScrollTextOverlay({ scrollProgress }: ScrollTextOverlayProps) {
  // 0% - 20% Fade opacity calculation
  const opacity1 =
    scrollProgress <= 0.05
      ? scrollProgress / 0.05
      : scrollProgress <= 0.18
      ? 1
      : scrollProgress <= 0.28
      ? (0.28 - scrollProgress) / 0.1
      : 0

  // 40% - 60% Fade opacity calculation
  const opacity2 =
    scrollProgress >= 0.35 && scrollProgress <= 0.45
      ? (scrollProgress - 0.35) / 0.1
      : scrollProgress > 0.45 && scrollProgress <= 0.58
      ? 1
      : scrollProgress > 0.58 && scrollProgress <= 0.68
      ? (0.68 - scrollProgress) / 0.1
      : 0

  // 80% - 100% Fade opacity calculation
  const opacity3 =
    scrollProgress >= 0.75 && scrollProgress <= 0.85
      ? (scrollProgress - 0.75) / 0.1
      : scrollProgress > 0.85
      ? 1
      : 0

  return (
    <div className="absolute inset-0 pointer-events-none z-20 flex flex-col items-center justify-center px-6 text-center">
      {/* 0% - 20% Overlay */}
      <div
        className="absolute transition-opacity duration-300 transform max-w-4xl"
        style={{ opacity: opacity1 }}
      >
        <span className="text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-neutral-400 mb-3 block">
          EDITION 01 / HYDRO-TECH
        </span>
        <h1 className="text-4xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-white leading-none">
          THE POCKET-SIZED WARDROBE.
        </h1>
      </div>

      {/* 40% - 60% Overlay */}
      <div
        className="absolute transition-opacity duration-300 transform max-w-3xl"
        style={{ opacity: opacity2 }}
      >
        <span className="text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-blue-400 mb-3 block font-semibold">
          INSTANT UNWRAPPING MECHANISM
        </span>
        <h2 className="text-4xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-white leading-none">
          JUST ADD WATER.
        </h2>
      </div>

      {/* 80% - 100% Overlay */}
      <div
        className="absolute transition-opacity duration-300 transform max-w-4xl"
        style={{ opacity: opacity3 }}
      >
        <span className="text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-emerald-400 mb-3 block font-semibold">
          240 GSM LONG-STAPLE COTTON
        </span>
        <h2 className="text-3xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-tight">
          100% PREMIUM COTTON. <br />
          <span className="text-neutral-400">UNFOLDS IN SECONDS.</span>
        </h2>
      </div>
    </div>
  )
}
