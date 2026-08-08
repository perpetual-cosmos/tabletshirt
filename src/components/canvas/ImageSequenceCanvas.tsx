'use client'

import React, { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EditorialStoryOverlay } from '@/components/ui/EditorialStoryOverlay'

interface ImageSequenceCanvasProps {
  totalFrames?: number
}

export function ImageSequenceCanvas({
  totalFrames = 240,
}: ImageSequenceCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [loadedCount, setLoadedCount] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  
  // Responsive Device Detection: Desktop (>= 768px) vs Mobile (< 768px)
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 768
    }
    return false
  })

  const imagesRef = useRef<HTMLImageElement[]>([])
  const frameObjRef = useRef({ frame: 0 })

  // Editorial Story Overlay refs for Hero & 4 Milestones
  const heroRef = useRef<HTMLDivElement>(null)
  const m1Ref = useRef<HTMLDivElement>(null)
  const m2Ref = useRef<HTMLDivElement>(null)
  const m3Ref = useRef<HTMLDivElement>(null)
  const m4Ref = useRef<HTMLDivElement>(null)

  // Background color hex codes: Desktop #8C8D8A (studio grey) | Mobile #111111 (dark)
  const activeBgColor = isDesktop ? '#8C8D8A' : '#111111'

  // 1. Listen for window resize to swap mobile vs desktop mode
  useEffect(() => {
    const checkBreakpoint = () => {
      const desktop = window.innerWidth >= 768
      setIsDesktop(desktop)
    }
    checkBreakpoint()
    window.addEventListener('resize', checkBreakpoint)
    return () => window.removeEventListener('resize', checkBreakpoint)
  }, [])

  // 2. Preload frames:
  // Mobile (< 768px) -> strictly loads from /mobileproductvid/
  // Desktop (>= 768px) -> strictly loads from /desktopproductvid/
  useEffect(() => {
    let isMounted = true
    const images: HTMLImageElement[] = []
    let loaded = 0
    setIsLoaded(false)
    setLoadedCount(0)

    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger)
    }

    const targetFolder = isDesktop ? '/desktopproductvid' : '/mobileproductvid'

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image()
      const frameNumStr = String(i).padStart(3, '0')

      img.src = `${targetFolder}/frame_${i}.jpg`

      img.onload = () => {
        if (!isMounted) return
        loaded++
        setLoadedCount(loaded)
        if (loaded === totalFrames) {
          setIsLoaded(true)
        }
      }

      img.onerror = () => {
        img.src = `${targetFolder}/ezgif-frame-${frameNumStr}.jpg`
        img.onload = () => {
          if (!isMounted) return
          loaded++
          setLoadedCount(loaded)
          if (loaded === totalFrames) {
            setIsLoaded(true)
          }
        }
        img.onerror = () => {
          if (!isMounted) return
          loaded++
          setLoadedCount(loaded)
          if (loaded === totalFrames) {
            setIsLoaded(true)
          }
        }
      }

      images.push(img)
    }

    imagesRef.current = images

    return () => {
      isMounted = false
    }
  }, [totalFrames, isDesktop])

  // 3. Render Frame Logic with exact background color blending (#8C8D8A vs #111111)
  const renderFrame = (index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const frameIndex = Math.min(totalFrames - 1, Math.max(0, index))
    const img = imagesRef.current[frameIndex]

    if (!img || !img.complete || img.naturalWidth === 0) return

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()

    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
    }

    ctx.save()
    ctx.scale(dpr, dpr)

    ctx.fillStyle = activeBgColor
    ctx.fillRect(0, 0, rect.width, rect.height)

    const imgRatio = img.naturalWidth / img.naturalHeight
    const canvasRatio = rect.width / rect.height

    let drawW = rect.width
    let drawH = rect.height

    if (canvasRatio > imgRatio) {
      drawW = rect.height * imgRatio
    } else {
      drawH = rect.width / imgRatio
    }

    const drawX = (rect.width - drawW) / 2
    const drawY = (rect.height - drawH) / 2

    ctx.drawImage(img, drawX, drawY, drawW, drawH)
    ctx.restore()
  }

  // 4. GSAP ScrollTrigger Pinned Animation & Editorial Story Milestones
  useEffect(() => {
    if (!isLoaded || !containerRef.current) return

    renderFrame(0)

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=5500',
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => {
          const progress = self.progress
          const currentFrame = Math.round(progress * (totalFrames - 1))
          renderFrame(currentFrame)

          // --- HERO SECTION PUNCHY STATEMENT (0% - 14% SCROLL) ---
          if (heroRef.current) {
            if (progress <= 0.14) {
              const op = 1 - progress / 0.12
              const opacityVal = Math.max(0, Math.min(1, op))
              heroRef.current.style.opacity = String(opacityVal)
              heroRef.current.style.transform = `translate(-50%, -50%) translateY(${(1 - opacityVal) * -30}px)`
            } else {
              heroRef.current.style.opacity = '0'
            }
          }

          // --- MILESTONE 1: THE SPACE-SAVING BENEFIT (14% - 36% SCROLL) ---
          if (m1Ref.current) {
            if (progress > 0.12 && progress <= 0.36) {
              let op = 0
              if (progress < 0.20) op = (progress - 0.12) / 0.08
              else if (progress <= 0.30) op = 1
              else op = (0.36 - progress) / 0.06
              const opacityVal = Math.max(0, Math.min(1, op))
              m1Ref.current.style.opacity = String(opacityVal)
              m1Ref.current.style.transform = `translateY(${(1 - opacityVal) * 35}px)`
            } else {
              m1Ref.current.style.opacity = '0'
            }
          }

          // --- MILESTONE 2: THE MECHANISM (36% - 60% SCROLL) ---
          if (m2Ref.current) {
            if (progress > 0.34 && progress <= 0.60) {
              let op = 0
              if (progress < 0.42) op = (progress - 0.34) / 0.08
              else if (progress <= 0.52) op = 1
              else op = (0.60 - progress) / 0.08
              const opacityVal = Math.max(0, Math.min(1, op))
              m2Ref.current.style.opacity = String(opacityVal)
              m2Ref.current.style.transform = `translateY(${(1 - opacityVal) * 35}px)`
            } else {
              m2Ref.current.style.opacity = '0'
            }
          }

          // --- MILESTONE 3: REAL-WORLD USE CASES (60% - 82% SCROLL) ---
          if (m3Ref.current) {
            if (progress > 0.58 && progress <= 0.82) {
              let op = 0
              if (progress < 0.66) op = (progress - 0.58) / 0.08
              else if (progress <= 0.75) op = 1
              else op = (0.82 - progress) / 0.07
              const opacityVal = Math.max(0, Math.min(1, op))
              m3Ref.current.style.opacity = String(opacityVal)
              m3Ref.current.style.transform = `translateY(${(1 - opacityVal) * 35}px)`
            } else {
              m3Ref.current.style.opacity = '0'
            }
          }

          // --- MILESTONE 4: THE FINAL PRODUCT (82% - 100% SCROLL) ---
          if (m4Ref.current) {
            if (progress > 0.80) {
              const op = Math.min(1, (progress - 0.80) / 0.10)
              const opacityVal = Math.max(0, Math.min(1, op))
              m4Ref.current.style.opacity = String(opacityVal)
              m4Ref.current.style.transform = `translateY(${(1 - opacityVal) * -20}px)`
            } else {
              m4Ref.current.style.opacity = '0'
            }
          }
        },
      })
    }, containerRef)

    const handleResize = () => renderFrame(Math.round(frameObjRef.current.frame))
    window.addEventListener('resize', handleResize)

    return () => {
      ctx.revert()
      window.removeEventListener('resize', handleResize)
    }
  }, [isLoaded, totalFrames, activeBgColor])

  return (
    <div
      ref={containerRef}
      className="relative w-screen h-screen overflow-hidden flex items-center justify-center transition-colors duration-500"
      style={{ backgroundColor: activeBgColor }}
    >
      {/* Preloader */}
      {!isLoaded && (
        <div
          className="absolute inset-0 z-[100] flex flex-col items-center justify-center text-white"
          style={{ backgroundColor: activeBgColor }}
        >
          <div className="w-12 h-12 rounded-full border-2 border-white/30 border-t-white animate-spin mb-4" />
          <span className="text-xs font-mono tracking-widest uppercase text-white/80 mb-2">
            Loading {isDesktop ? 'Desktop (/desktopproductvid)' : 'Mobile (/mobileproductvid)'} Experience
          </span>
          <div className="w-56 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-150"
              style={{ width: `${Math.round((loadedCount / totalFrames) * 100)}%` }}
            />
          </div>
          <span className="text-[11px] font-mono text-white/60 mt-2">
            {loadedCount} / {totalFrames} FRAMES CACHED
          </span>
        </div>
      )}

      {/* Dead-Center Canvas Wrapper */}
      <div className="w-full h-full flex items-center justify-center z-10">
        <canvas
          ref={canvasRef}
          className="w-full h-full block pointer-events-none object-contain"
        />
      </div>

      {/* High-Information Editorial Scrollytelling Overlay */}
      <EditorialStoryOverlay
        heroRef={heroRef}
        m1Ref={m1Ref}
        m2Ref={m2Ref}
        m3Ref={m3Ref}
        m4Ref={m4Ref}
        isDesktop={isDesktop}
      />
    </div>
  )
}
