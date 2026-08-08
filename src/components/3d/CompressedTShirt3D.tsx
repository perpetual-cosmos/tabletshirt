'use client'

import React, { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, useTexture } from '@react-three/drei'
import * as THREE from 'three'

interface CompressedTShirt3DProps {
  scrollProgress: number
  activeHotspot: number | null
  setActiveHotspot: (id: number | null) => void
}

export function CompressedTShirt3D({
  scrollProgress,
  activeHotspot,
  setActiveHotspot,
}: CompressedTShirt3DProps) {
  const groupRef = useRef<THREE.Group>(null)
  const tabletGroupRef = useRef<THREE.Group>(null)
  const tshirtGroupRef = useRef<THREE.Group>(null)
  const frontMeshRef = useRef<THREE.Mesh>(null)
  const dropletsRef = useRef<THREE.Group>(null)

  const [isFacingCamera, setIsFacingCamera] = useState(true)

  // Load user's uploaded high-res product cutouts and fabric normal maps
  const textures = useTexture({
    tabletCutout: '/product/compressed_tablet_cutout.png',
    tshirtCutout: '/product/tshirt_tablet_cutout.png',
    fabricNormal: '/product/fabric_normal.png',
  })

  useMemo(() => {
    if (textures.tabletCutout) {
      textures.tabletCutout.colorSpace = THREE.SRGBColorSpace
      textures.tabletCutout.generateMipmaps = true
    }
    if (textures.tshirtCutout) {
      textures.tshirtCutout.colorSpace = THREE.SRGBColorSpace
      textures.tshirtCutout.generateMipmaps = true
    }
    if (textures.fabricNormal) {
      textures.fabricNormal.wrapS = THREE.RepeatWrapping
      textures.fabricNormal.wrapT = THREE.RepeatWrapping
      textures.fabricNormal.repeat.set(8, 8)
    }
  }, [textures])

  // Curved 3D Front & Back Geometries for the T-Shirt
  const [torsoFrontGeo, torsoBackGeo] = useMemo(() => {
    const geoTF = new THREE.PlaneGeometry(2.3, 2.7, 48, 48)
    const posTF = geoTF.attributes.position

    for (let i = 0; i < posTF.count; i++) {
      const x = posTF.getX(i)
      const y = posTF.getY(i)
      const zCurve = Math.cos(x * 1.3) * 0.1 - Math.sin(y * 1.4) * 0.05
      const foldRipple = Math.sin(x * 3.5 + y * 2.5) * 0.012
      posTF.setZ(i, zCurve + foldRipple)
    }
    geoTF.computeVertexNormals()

    const geoTB = new THREE.PlaneGeometry(2.3, 2.7, 48, 48)
    const posTB = geoTB.attributes.position

    for (let i = 0; i < posTB.count; i++) {
      const x = posTB.getX(i)
      const y = posTB.getY(i)
      const zCurve = Math.cos(x * 1.3) * 0.08 - Math.cos(y * 1.6) * 0.04
      posTB.setZ(i, zCurve)
    }
    geoTB.computeVertexNormals()

    return [geoTF, geoTB]
  }, [])

  // Refractive Glass Water Droplets
  const dropletCount = 35
  const dropletData = useMemo(() => {
    const data = []
    for (let i = 0; i < dropletCount; i++) {
      data.push({
        initialPos: [
          (Math.random() - 0.5) * 3.2,
          (Math.random() - 0.5) * 3.2,
          (Math.random() - 0.5) * 1.6,
        ] as [number, number, number],
        scale: 0.04 + Math.random() * 0.08,
        speed: 0.6 + Math.random() * 1.5,
        offset: Math.random() * Math.PI * 2,
      })
    }
    return data
  }, [])

  // Frame update loop for continuous 3D scroll timeline
  useFrame((state, delta) => {
    if (!groupRef.current) return

    const time = state.clock.getElapsedTime()

    // Morph progress calculation (scrollProgress between 0.15 and 0.55)
    const morphFactor = THREE.MathUtils.clamp(
      (scrollProgress - 0.15) / 0.4,
      0,
      1
    )

    const easedMorph =
      morphFactor < 0.5
        ? 4 * morphFactor * morphFactor * morphFactor
        : 1 - Math.pow(-2 * morphFactor + 2, 3) / 2

    // 1. Tablet Scale & Morphing Transition
    if (tabletGroupRef.current) {
      const tabletScaleY = THREE.MathUtils.lerp(1, 0.04, easedMorph)
      const tabletScaleXZ = THREE.MathUtils.lerp(1, 0.2, easedMorph)
      tabletGroupRef.current.scale.set(tabletScaleXZ, tabletScaleY, tabletScaleXZ)

      if (scrollProgress < 0.25) {
        tabletGroupRef.current.rotation.y = Math.sin(time * 0.7) * 0.18
        tabletGroupRef.current.rotation.x = Math.cos(time * 0.5) * 0.08
      }
    }

    // 2. T-Shirt Expansion & Interactive Parallax Tilt (Optimized for Front Image)
    if (tshirtGroupRef.current) {
      const tshirtScale = THREE.MathUtils.lerp(0.15, 1.42, easedMorph)
      const tshirtYPos = THREE.MathUtils.lerp(-0.7, 0.05, easedMorph)
      tshirtGroupRef.current.scale.set(tshirtScale, tshirtScale, tshirtScale)
      tshirtGroupRef.current.position.y = tshirtYPos

      // Gentle floating animation
      if (frontMeshRef.current) {
        frontMeshRef.current.rotation.z = Math.sin(time * 1.4) * 0.012
      }

      // Elegant front-focused rotation (+/- 45 degree tilt range)
      if (scrollProgress > 0.48) {
        const tiltAngle = Math.sin(time * 0.4) * 0.45
        tshirtGroupRef.current.rotation.y = tiltAngle
        tshirtGroupRef.current.rotation.x = Math.sin(time * 0.6) * 0.05

        setIsFacingCamera(Math.abs(tiltAngle) < 0.8)
      } else {
        tshirtGroupRef.current.rotation.y = Math.sin(time * 0.4) * 0.18
        tshirtGroupRef.current.rotation.x = (1 - easedMorph) * 0.18
        setIsFacingCamera(true)
      }
    }

    // 3. Levitation float
    groupRef.current.position.y = Math.sin(time * 1.4) * 0.07

    // 4. Refractive Water Droplets Physics
    if (dropletsRef.current) {
      const intensity = Math.sin(easedMorph * Math.PI)
      dropletsRef.current.visible = intensity > 0.02
      if (dropletsRef.current.visible) {
        dropletsRef.current.children.forEach((child, idx) => {
          const d = dropletData[idx]
          if (d) {
            child.position.y = d.initialPos[1] + Math.sin(time * d.speed + d.offset) * 0.18
            child.position.x = d.initialPos[0] + Math.cos(time * d.speed * 0.8 + d.offset) * 0.12
            child.rotation.x += delta * d.speed
          }
        })
      }
    }
  })

  // Hotspots Metadata tightly anchored onto front shirt surface
  const hotspots = [
    {
      id: 1,
      position: [0, 0.95, 0.14] as [number, number, number],
      title: '100% Organic Cotton',
      description: '240 GSM long-staple organic cotton with ultra-soft hand feel.',
      tag: 'MATERIAL',
    },
    {
      id: 2,
      position: [0, 0.05, 0.16] as [number, number, number],
      title: 'Expands in Seconds',
      description: 'Submerge in 50ml of clean water to unwrap into a smooth shirt.',
      tag: 'HYDRO-TECH',
    },
    {
      id: 3,
      position: [-0.85, -0.55, 0.14] as [number, number, number],
      title: 'Perfect for Travel',
      description: 'Fits into any jacket pocket or EDC pouch. Weighs only 140g.',
      tag: 'PORTABILITY',
    },
  ]

  return (
    <group ref={groupRef}>
      {/* ========================================================= */}
      {/* --- STAGE 0: UPLOADED SHRINK-WRAPPED COMPRESSED TABLET --- */}
      {/* ========================================================= */}
      <group ref={tabletGroupRef} position={[0, 0, 0]}>
        {/* Front Tablet Face (Uploaded Asset) */}
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[2.2, 2.7, 16, 16]} />
          <meshStandardMaterial
            map={textures.tabletCutout}
            transparent
            alphaTest={0.04}
            roughness={0.25}
            metalness={0.05}
            side={THREE.FrontSide}
          />
        </mesh>

        {/* Back Tablet Face */}
        <mesh position={[0, 0, -0.06]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[2.2, 2.7, 16, 16]} />
          <meshStandardMaterial
            map={textures.tabletCutout}
            transparent
            alphaTest={0.04}
            roughness={0.25}
            metalness={0.05}
            side={THREE.FrontSide}
          />
        </mesh>
      </group>

      {/* ========================================================= */}
      {/* --- STAGE 1 & 2: UPLOADED WHITE T-SHIRT GARMENT --- */}
      {/* ========================================================= */}
      <group ref={tshirtGroupRef} position={[0, 0, 0]}>
        {/* FRONT SIDE OF T-SHIRT (Uploaded High-Res Asset & Cloth Curvature) */}
        <mesh ref={frontMeshRef} geometry={torsoFrontGeo} position={[0, 0, 0.04]}>
          <meshPhysicalMaterial
            map={textures.tshirtCutout}
            normalMap={textures.fabricNormal}
            normalScale={new THREE.Vector2(0.3, 0.3)}
            transparent
            alphaTest={0.04}
            roughness={0.7}
            metalness={0.0}
            sheen={0.9}
            sheenRoughness={0.25}
            sheenColor={new THREE.Color('#FFFFFF')}
            side={THREE.FrontSide}
          />
        </mesh>

        {/* BACK SIDE OF T-SHIRT (Matching Organic White Cotton Back) */}
        <mesh geometry={torsoBackGeo} position={[0, 0, -0.04]} rotation={[0, Math.PI, 0]}>
          <meshPhysicalMaterial
            color="#FAFAFA"
            normalMap={textures.fabricNormal}
            normalScale={new THREE.Vector2(0.3, 0.3)}
            roughness={0.75}
            metalness={0.0}
            sheen={0.8}
            sheenRoughness={0.3}
            sheenColor={new THREE.Color('#FFFFFF')}
            side={THREE.FrontSide}
          />
        </mesh>

        {/* Inner Neck Tag Label (TABLETTSHIRT™) */}
        <mesh position={[0, 0.98, -0.02]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.5, 0.22]} />
          <meshBasicMaterial color="#EAEAEF" transparent opacity={0.9} />
        </mesh>

        {/* Floating 3D Feature Hotspots (ONLY VISIBLE WHEN FACING CAMERA) */}
        {scrollProgress > 0.55 &&
          isFacingCamera &&
          hotspots.map((spot) => (
            <Html
              key={spot.id}
              position={spot.position}
              center
              distanceFactor={5.5}
              className="pointer-events-auto"
            >
              <div className="relative group cursor-pointer">
                {/* Marker Button */}
                <button
                  onClick={() =>
                    setActiveHotspot(activeHotspot === spot.id ? null : spot.id)
                  }
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    activeHotspot === spot.id
                      ? 'bg-white text-black scale-125 shadow-xl'
                      : 'bg-black/80 text-white border border-white/30 hover:scale-110 shadow-md backdrop-blur-md'
                  }`}
                >
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/40 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                  </span>
                </button>

                {/* Hotspot Card Tooltip */}
                <div
                  className={`absolute left-10 top-1/2 -translate-y-1/2 w-64 p-4 rounded-xl glass-card text-left transition-all duration-300 z-50 pointer-events-auto ${
                    activeHotspot === spot.id
                      ? 'opacity-100 translate-x-0 scale-100 shadow-2xl'
                      : 'opacity-0 -translate-x-4 scale-95 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100'
                  }`}
                >
                  <span className="text-[10px] font-mono tracking-widest uppercase text-blue-400 font-semibold block mb-1">
                    {spot.tag}
                  </span>
                  <h4 className="text-sm font-bold text-white font-display mb-1">
                    {spot.title}
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {spot.description}
                  </p>
                </div>
              </div>
            </Html>
          ))}
      </group>

      {/* ========================================================= */}
      {/* --- REFRACTIVE GLASS WATER DROPLET SPHERES --- */}
      {/* ========================================================= */}
      <group ref={dropletsRef}>
        {dropletData.map((d, idx) => (
          <mesh
            key={idx}
            position={d.initialPos}
            scale={[d.scale, d.scale, d.scale]}
          >
            <sphereGeometry args={[1, 20, 20]} />
            <meshPhysicalMaterial
              transmission={0.96}
              opacity={0.88}
              transparent
              roughness={0.02}
              ior={1.333}
              color="#E0F2FE"
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
