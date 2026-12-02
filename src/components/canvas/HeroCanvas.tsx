import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import DeskScene from '@/components/canvas/DeskScene'

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0.8, 4.2], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <DeskScene />
      </Suspense>
    </Canvas>
  )
}
