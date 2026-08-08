'use client'

import React from 'react'
import { ArrowRight, Bookmark } from 'lucide-react'

interface StickyBottomBarProps {
  onBookInAdvance: () => void
  onInterested: () => void
}

export function StickyBottomBar({
  onBookInAdvance,
  onInterested,
}: StickyBottomBarProps) {
  return (
    <div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-auto pointer-events-auto"
      style={{ position: 'fixed', bottom: '2rem', zIndex: 100 }}
    >
      {/* Sleek Frosted-Glass Floating Dock */}
      <div className="backdrop-blur-xl bg-white/75 border border-black/10 px-6 py-3.5 rounded-full flex items-center gap-4 shadow-2xl transition-all duration-300 hover:bg-white/85">
        {/* Secondary Action: Minimalist Thin-Outlined Ghost Button */}
        <button
          onClick={onInterested}
          className="px-5 py-2.5 rounded-full border border-black/20 text-black text-xs font-medium uppercase tracking-wider hover:bg-black/5 hover:border-black transition-all duration-300 active:scale-95 flex items-center gap-2"
        >
          <Bookmark size={13} className="text-black/60" />
          <span>Interested</span>
        </button>

        {/* Primary Action: Solid Jet-Black Pill Button */}
        <button
          onClick={onBookInAdvance}
          className="px-6 py-2.5 rounded-full bg-black text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-all duration-300 active:scale-95 shadow-lg flex items-center gap-2"
        >
          <span>Book in Advance</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  )
}
