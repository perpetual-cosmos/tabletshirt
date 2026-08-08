'use client'

import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import { HeroHeader } from '@/components/ui/HeroHeader'
import { StickyBottomBar } from '@/components/ui/StickyBottomBar'
import { ReservationModal } from '@/components/ui/ReservationModal'
import { InterestDrawer } from '@/components/ui/InterestDrawer'

// Dynamic import of ImageSequenceCanvas for GSAP ScrollTrigger
const ImageSequenceCanvas = dynamic(
  () => import('@/components/canvas/ImageSequenceCanvas').then((mod) => mod.ImageSequenceCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="w-screen h-screen flex items-center justify-center bg-[#111111] md:bg-[#8C8D8A]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono tracking-widest uppercase text-neutral-300">
            Initializing Canvas...
          </span>
        </div>
      </div>
    ),
  }
)

export default function Home() {
  const [isReservationOpen, setIsReservationOpen] = useState(false)
  const [isInterestOpen, setIsInterestOpen] = useState(false)

  return (
    <main className="relative w-full bg-[#111111] md:bg-[url('/desktopbackground.png')] md:bg-cover md:bg-center text-white selection:bg-white selection:text-black transition-colors duration-500">
      {/* --- INVISIBLE BRUTALIST HEADER (EDITION 01 / SPECS / AUDIO) --- */}
      <HeroHeader />

      {/* --- FULLSCREEN PINNED GSAP CANVAS & TECHNICAL SPEC OVERLAY --- */}
      <ImageSequenceCanvas totalFrames={240} />

      {/* --- SLEEK FROSTED-GLASS FLOATING DOCK (FIXED AT BOTTOM CENTER 2REM) --- */}
      <StickyBottomBar
        onBookInAdvance={() => setIsReservationOpen(true)}
        onInterested={() => setIsInterestOpen(true)}
      />

      {/* --- PRE-ORDER RESERVATION MODAL --- */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {/* --- INTEREST SUBSCRIPTION DRAWER --- */}
      <InterestDrawer
        isOpen={isInterestOpen}
        onClose={() => setIsInterestOpen(false)}
      />
    </main>
  )
}


