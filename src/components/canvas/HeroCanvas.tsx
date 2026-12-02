import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import DeskScene from '@/components/canvas/DeskScene'

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0.15, 1.1, 4.2], fov: 36 }}
      dpr={[1, 1.6]}
      gl={{
        antialias: true,
        alpha: true,
        toneMappingExposure: 1.15,
        preserveDrawingBuffer: true,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
      className="!absolute inset-0 h-full w-full"
    >
      <Suspense fallback={null}>
        <DeskScene />
      </Suspense>
    </Canvas>
  )
}
