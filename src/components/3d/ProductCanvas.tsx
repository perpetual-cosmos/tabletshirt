'use client'

import React, { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { CompressedTShirt3D } from './CompressedTShirt3D'

interface ProductCanvasProps {
  scrollProgress: number
  activeHotspot: number | null
  setActiveHotspot: (id: number | null) => void
}

function CanvasFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
        <span className="text-xs font-mono tracking-widest uppercase text-neutral-400">Loading Ultra 3D Engine...</span>
      </div>
    </div>
  )
}

export function ProductCanvas({
  scrollProgress,
  activeHotspot,
  setActiveHotspot,
}: ProductCanvasProps) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return <CanvasFallback />
  }

  return (
    <div className="relative w-full h-full pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 5.0], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMappingExposure: 1.1,
        }}
        className="w-full h-full"
      >
        {/* Studio HDRI Environment Preset for photorealistic lighting & reflections */}
        <Environment preset="studio" environmentIntensity={0.8}>
          <Lightformer
            form="rect"
            intensity={2}
            position={[5, 5, 4]}
            scale={[10, 10, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            position={[-5, 2, -2]}
            scale={[8, 8, 1]}
            color="#E0F2FE"
          />
        </Environment>

        {/* Dynamic Studio Key & Rim Lighting */}
        <ambientLight intensity={0.9} />
        <directionalLight
          position={[6, 10, 6]}
          intensity={2.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0001}
        />
        <pointLight position={[-6, -3, -4]} intensity={1.2} color="#F0F9FF" />
        <spotLight
          position={[0, 12, 4]}
          intensity={2.0}
          angle={0.5}
          penumbra={0.9}
        />

        <Suspense fallback={null}>
          <CompressedTShirt3D
            scrollProgress={scrollProgress}
            activeHotspot={activeHotspot}
            setActiveHotspot={setActiveHotspot}
          />

          <ContactShadows
            position={[0, -2.15, 0]}
            opacity={0.5}
            scale={9}
            blur={2.2}
            far={4.5}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
