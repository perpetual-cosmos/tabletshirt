'use client'

import React, { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface ImageSequenceCanvasProps {
  totalFrames?: number
  onBookInAdvance?: () => void
  onInterested?: () => void
}

export function ImageSequenceCanvas({
  totalFrames = 240,
}: ImageSequenceCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [loadedCount, setLoadedCount] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  const imagesRef = useRef<HTMLImageElement[]>([])
  const frameObjRef = useRef({ frame: 0 })

  // Text overlay elements refs for GSAP ScrollTrigger opacity animations
  const text1Ref = useRef<HTMLDivElement>(null)
  const text2Ref = useRef<HTMLDivElement>(null)
  const text3Ref = useRef<HTMLDivElement>(null)

  // 1. Asynchronous Image Preloader with caching
  useEffect(() => {
    let isMounted = true
    const images: HTMLImageElement[] = []
    let loaded = 0

    // Register GSAP ScrollTrigger
    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger)
    }

    // Dynamic file path generation pointing to /producatvid/
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image()
      const frameNumStr = String(i).padStart(3, '0')
      
      // Target directory /public/producatvid/ as specified
      img.src = `/producatvid/frame_${i}.jpg`

      img.onload = () => {
        if (!isMounted) return
        loaded++
        setLoadedCount(loaded)
        if (loaded === totalFrames) {
          setIsLoaded(true)
        }
      }

      img.onerror = () => {
        // Fallback to ezgif-frame-001.jpg if frame_X.jpg fails
        img.src = `/producatvid/ezgif-frame-${frameNumStr}.jpg`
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
  }, [totalFrames])

  // 2. Render Frame Logic (object-fit: contain centered drawing)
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

    // Background solid off-white (#F5F5F7)
    ctx.fillStyle = '#F5F5F7'
    ctx.fillRect(0, 0, rect.width, rect.height)

    // Dynamic Object-Fit: Contain Centering Logic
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

  // 3. GSAP ScrollTrigger Pinned Animation Setup
  useEffect(() => {
    if (!isLoaded || !containerRef.current) return

    // Initial render of first frame
    renderFrame(0)

    const ctx = gsap.context(() => {
      // Main ScrollTrigger timeline scrubbing frame sequence
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=4500',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const currentFrame = Math.round(self.progress * (totalFrames - 1))
            renderFrame(currentFrame)
          },
        },
      })

      // Frame Object Scrubbing
      tl.to(frameObjRef.current, {
        frame: totalFrames - 1,
        ease: 'none',
        duration: 1,
      })

      // 0% - 20% Scroll Text Overlay Animation
      if (text1Ref.current) {
        gsap.fromTo(
          text1Ref.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.15,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: '+=800',
              scrub: true,
            },
          }
        )
        gsap.to(text1Ref.current, {
          opacity: 0,
          y: -30,
          duration: 0.15,
          scrollTrigger: {
            trigger: containerRef.current,
            start: '+=600',
            end: '+=1000',
            scrub: true,
          },
        })
      }

      // 40% - 60% Scroll Text Overlay Animation
      if (text2Ref.current) {
        gsap.fromTo(
          text2Ref.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.15,
            scrollTrigger: {
              trigger: containerRef.current,
              start: '+=1600',
              end: '+=2200',
              scrub: true,
            },
          }
        )
        gsap.to(text2Ref.current, {
          opacity: 0,
          y: -30,
          duration: 0.15,
          scrollTrigger: {
            trigger: containerRef.current,
            start: '+=2400',
            end: '+=2900',
            scrub: true,
          },
        })
      }

      // 80% - 100% Scroll Text Overlay Animation
      if (text3Ref.current) {
        gsap.fromTo(
          text3Ref.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.15,
            scrollTrigger: {
              trigger: containerRef.current,
              start: '+=3400',
              end: '+=4200',
              scrub: true,
            },
          }
        )
      }
    }, containerRef)

    // Handle Window Resize
    const handleResize = () => renderFrame(Math.round(frameObjRef.current.frame))
    window.addEventListener('resize', handleResize)

    return () => {
      ctx.revert()
      window.removeEventListener('resize', handleResize)
    }
  }, [isLoaded, totalFrames])

  return (
    <div
      ref={containerRef}
      className="relative w-screen h-screen bg-[#F5F5F7] text-black overflow-hidden flex items-center justify-center"
    >
      {/* Sleek Minimal Preloader */}
      {!isLoaded && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#F5F5F7] text-black">
          <div className="w-12 h-12 rounded-full border-2 border-black/20 border-t-black animate-spin mb-4" />
          <span className="text-xs font-mono tracking-widest uppercase text-neutral-500 mb-2">
            Pre-Loading Experience
          </span>
          <div className="w-56 h-1.5 bg-black/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-black transition-all duration-150"
              style={{ width: `${Math.round((loadedCount / totalFrames) * 100)}%` }}
            />
          </div>
          <span className="text-[11px] font-mono text-neutral-400 mt-2">
            {loadedCount} / {totalFrames} FRAMES CACHED
          </span>
        </div>
      )}

      {/* Perfectly Centered Canvas Wrapper */}
      <div className="w-full h-full flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-full h-full block pointer-events-none object-contain"
        />
      </div>

      {/* --- NARRATIVE TEXT OVERLAYS --- */}
      {/* 0% - 20% Overlay */}
      <div
        ref={text1Ref}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none opacity-0"
      >
        <span className="text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-neutral-500 mb-3 block">
          EDITION 01 / HYDRO-COMPRESSED
        </span>
        <h1 className="text-4xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-black leading-none max-w-5xl">
          The Pocket-Sized Wardrobe.
        </h1>
      </div>

      {/* 40% - 60% Overlay */}
      <div
        ref={text2Ref}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none opacity-0"
      >
        <span className="text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-blue-600 mb-3 block font-semibold">
          HYDRO-EXPANSION ACTIVATION
        </span>
        <h2 className="text-4xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-black leading-none max-w-4xl">
          Just Add Water.
        </h2>
      </div>

      {/* 80% - 100% Overlay */}
      <div
        ref={text3Ref}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none opacity-0"
      >
        <span className="text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-emerald-600 mb-3 block font-semibold">
          100% ORGANIC COTTON
        </span>
        <h2 className="text-3xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-black leading-tight max-w-5xl">
          100% Premium Cotton. <br />
          <span className="text-neutral-500">Unfolds in Seconds.</span>
        </h2>
      </div>
    </div>
  )
}
