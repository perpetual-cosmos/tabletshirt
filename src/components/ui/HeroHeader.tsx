'use client'

import React, { useState } from 'react'
import { Volume2, VolumeX, ShieldCheck } from 'lucide-react'

export function HeroHeader() {
  const [isMuted, setIsMuted] = useState(true)

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 py-6 md:px-12 flex justify-between items-center pointer-events-auto">
      {/* Brand & Edition */}
      <div className="flex items-center gap-4">
        <div className="w-9 h-9 rounded-full bg-white text-black font-syne font-extrabold flex items-center justify-center text-sm shadow-xl tracking-tighter">
          T
        </div>
        <div className="flex flex-col">
          <span className="font-display font-bold text-sm tracking-tight uppercase text-white">
            TABLETTSHIRT™
          </span>
          <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
            EDITION 01 / 2026
          </span>
        </div>
      </div>

      {/* Center Status Badge */}
      <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-sm text-xs font-mono text-white">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span className="text-neutral-200 font-medium tracking-wide">
          LIMITED HYDRO-COMPRESSED BATCH
        </span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="p-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 shadow-sm"
          title={isMuted ? 'Unmute Ambient Sound' : 'Mute Sound'}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        <a
          href="#specifications"
          className="hidden sm:flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
        >
          <ShieldCheck size={14} />
          <span>SPECS</span>
        </a>
      </div>
    </header>
  )
}
