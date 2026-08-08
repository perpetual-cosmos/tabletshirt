'use client'

import React, { useRef, useEffect, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EditorialStoryOverlay } from '@/components/ui/EditorialStoryOverlay'

interface ImageSequenceCanvasProps {
  totalFrames?: number
}

// Priority step for keyframe preloading (loads 1 out of 4 frames first for instant interactivity)
const PRIORITY_STEP = 4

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

  // Helper to load a single image with fallback src support
  const loadImage = (index: number, targetFolder: string): Promise<HTMLImageElement> => {
    return new Promise((resolve) => {
      const img = new Image()
      const frameIndex = index + 1 // 1-indexed filenames
      const frameNumStr = String(frameIndex).padStart(3, '0')

      img.src = `${targetFolder}/frame_${frameIndex}.jpg`

      img.onload = () => resolve(img)
      img.onerror = () => {
        img.src = `${targetFolder}/ezgif-frame-${frameNumStr}.jpg`
        img.onload = () => resolve(img)
        img.onerror = () => resolve(img)
      }
    })
  }

  // 2. Progressive 2-Phase Preloading: Priority Keyframes First -> Background Fill
  useEffect(() => {
    let isMounted = true
    setIsLoaded(false)
    setLoadedCount(0)

    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger)
    }

    const targetFolder = isDesktop ? '/desktopproductvid' : '/mobileproductvid'
    const images: HTMLImageElement[] = new Array(totalFrames)

    // Identify priority keyframe indices
    const priorityIndices: number[] = []
    for (let i = 0; i < totalFrames; i += PRIORITY_STEP) {
      priorityIndices.push(i)
    }
    if (priorityIndices[priorityIndices.length - 1] !== totalFrames - 1) {
      priorityIndices.push(totalFrames - 1)
    }

    const remainingIndices: number[] = []
    for (let i = 0; i < totalFrames; i++) {
      if (!priorityIndices.includes(i)) {
        remainingIndices.push(i)
      }
    }

    let loadedPriority = 0
    let totalLoaded = 0

    // Phase 1: Priority Keyframes
    priorityIndices.forEach((idx) => {
      loadImage(idx, targetFolder).then((img) => {
        if (!isMounted) return
        images[idx] = img
        loadedPriority++
        totalLoaded++
        setLoadedCount(totalLoaded)

        // Once all priority keyframes load, mark interactive!
        if (loadedPriority === priorityIndices.length) {
          imagesRef.current = images
          setIsLoaded(true)

          // Phase 2: Background Fill remaining intermediate frames in micro-batches
          const loadRemainingInBatches = (batchIndex: number) => {
            if (!isMounted || batchIndex >= remainingIndices.length) return
            const batchSize = 6
            const batch = remainingIndices.slice(batchIndex, batchIndex + batchSize)

            Promise.all(batch.map((i) => loadImage(i, targetFolder))).then((loadedImgs) => {
              if (!isMounted) return
              batch.forEach((i, bIdx) => {
                images[i] = loadedImgs[bIdx]
                totalLoaded++
              })
              setLoadedCount(totalLoaded)

              if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
                window.requestIdleCallback(() => loadRemainingInBatches(batchIndex + batchSize))
              } else {
                setTimeout(() => loadRemainingInBatches(batchIndex + batchSize), 20)
              }
            })
          }

          loadRemainingInBatches(0)
        }
      })
    })

    return () => {
      isMounted = false
    }
  }, [totalFrames, isDesktop])

  const desktopBgRef = useRef<HTMLImageElement | null>(null)

  // 3. Render Frame Logic with Nearest-Frame Fallback & Desktop Background Image
  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const frameIndex = Math.min(totalFrames - 1, Math.max(0, index))
    let img = imagesRef.current[frameIndex]

    // Fallback: If target frame isn't loaded yet, find nearest loaded frame
    if (!img || !img.complete || img.naturalWidth === 0) {
      let nearestDist = Infinity
      let nearestImg: HTMLImageElement | null = null

      for (let i = 0; i < imagesRef.current.length; i++) {
        const candidate = imagesRef.current[i]
        if (candidate && candidate.complete && candidate.naturalWidth > 0) {
          const dist = Math.abs(i - frameIndex)
          if (dist < nearestDist) {
            nearestDist = dist
            nearestImg = candidate
          }
        }
      }
      if (nearestImg) img = nearestImg
    }

    if (!img || !img.complete || img.naturalWidth === 0) return

    const rect = canvas.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    ctx.save()
    const dpr = window.devicePixelRatio || 1
    ctx.scale(dpr, dpr)

    const canvasRatio = rect.width / rect.height

    // Draw Desktop Background Image if loaded, otherwise fallback color
    if (isDesktop && desktopBgRef.current && desktopBgRef.current.complete && desktopBgRef.current.naturalWidth > 0) {
      const bgImg = desktopBgRef.current
      const bgRatio = bgImg.naturalWidth / bgImg.naturalHeight
      let bgW = rect.width
      let bgH = rect.height
      if (canvasRatio > bgRatio) {
        bgH = rect.width / bgRatio
      } else {
        bgW = rect.height * bgRatio
      }
      const bgX = (rect.width - bgW) / 2
      const bgY = (rect.height - bgH) / 2
      ctx.drawImage(bgImg, bgX, bgY, bgW, bgH)
    } else {
      ctx.fillStyle = activeBgColor
      ctx.fillRect(0, 0, rect.width, rect.height)
    }

    const imgRatio = img.naturalWidth / img.naturalHeight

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
  }, [totalFrames, activeBgColor, isDesktop])

  // Load desktop background image
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const bgImg = new Image()
      bgImg.src = '/desktopbackground.png'
      bgImg.onload = () => {
        desktopBgRef.current = bgImg
        if (isDesktop) {
          renderFrame(Math.round(frameObjRef.current.frame))
        }
      }
    }
  }, [isDesktop, renderFrame])

  // 4. ResizeObserver for smooth pixel sizing without re-allocation during scrub
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      const newWidth = Math.round(rect.width * dpr)
      const newHeight = Math.round(rect.height * dpr)

      if (canvas.width !== newWidth || canvas.height !== newHeight) {
        canvas.width = newWidth
        canvas.height = newHeight
        renderFrame(Math.round(frameObjRef.current.frame))
      }
    }

    updateCanvasSize()

    const resizeObserver = new ResizeObserver(() => {
      updateCanvasSize()
    })

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
    }

    return () => resizeObserver.disconnect()
  }, [renderFrame])

  // 5. GSAP ScrollTrigger Pinned Animation & Editorial Story Milestones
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
          frameObjRef.current.frame = currentFrame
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
              m3Ref.current.style.transform = `translateY(calc(-50% + ${(1 - opacityVal) * 35}px))`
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

    return () => {
      ctx.revert()
    }
  }, [isLoaded, totalFrames, renderFrame])

  return (
    <div
      ref={containerRef}
      className="relative w-screen h-screen overflow-hidden flex items-center justify-center transition-colors duration-500 bg-cover bg-center"
      style={{
        backgroundColor: activeBgColor,
        backgroundImage: isDesktop ? 'url(/desktopbackground.png)' : 'none',
      }}
    >
      {/* Preloader */}
      {!isLoaded && (
        <div
          className="absolute inset-0 z-[100] flex flex-col items-center justify-center text-white bg-cover bg-center"
          style={{
            backgroundColor: activeBgColor,
            backgroundImage: isDesktop ? 'url(/desktopbackground.png)' : 'none',
          }}
        >
          <div className="w-12 h-12 rounded-full border-2 border-white/30 border-t-white animate-spin mb-4" />
          <span className="text-xs font-mono tracking-widest uppercase text-white/80 mb-2">
            Loading {isDesktop ? 'Desktop' : 'Mobile'} Experience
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
