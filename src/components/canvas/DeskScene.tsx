import { ContactShadows, Environment, Float, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group, Mesh } from 'three'
import * as THREE from 'three'

function Desk() {
  return (
    <RoundedBox args={[3.6, 0.18, 2.2]} radius={0.08} smoothness={4} position={[0, -0.55, 0]}>
      <meshStandardMaterial color="#2a2a33" roughness={0.55} metalness={0.15} />
    </RoundedBox>
  )
}

function Laptop() {
  return (
    <group position={[0.15, -0.2, 0.05]} rotation={[0, -0.35, 0]}>
      <RoundedBox args={[1.35, 0.06, 0.9]} radius={0.03} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1a1a22" roughness={0.4} metalness={0.4} />
      </RoundedBox>
      <group position={[0, 0.42, -0.38]} rotation={[-0.18, 0, 0]}>
        <RoundedBox args={[1.28, 0.82, 0.05]} radius={0.03}>
          <meshStandardMaterial color="#121218" roughness={0.35} metalness={0.45} />
        </RoundedBox>
        <mesh position={[0, 0.02, 0.03]}>
          <planeGeometry args={[1.12, 0.68]} />
          <meshStandardMaterial
            color="#4cc9f0"
            emissive="#4cc9f0"
            emissiveIntensity={1.4}
            toneMapped={false}
          />
        </mesh>
        {[0.18, 0.05, -0.08, -0.21].map((y, i) => (
          <mesh key={i} position={[-0.28, y, 0.035]}>
            <planeGeometry args={[0.45 - i * 0.05, 0.035]} />
            <meshBasicMaterial color="#e8fbff" transparent opacity={0.55} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function Tower() {
  return (
    <group position={[-1.15, -0.05, -0.25]}>
      <RoundedBox args={[0.55, 1.05, 0.7]} radius={0.05}>
        <meshStandardMaterial color="#1d1d26" roughness={0.45} metalness={0.35} />
      </RoundedBox>
      <mesh position={[0.28, -0.15, 0]}>
        <boxGeometry args={[0.04, 0.18, 0.18]} />
        <meshStandardMaterial
          color="#9b5cff"
          emissive="#9b5cff"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 0.42, 0.36]}>
        <circleGeometry args={[0.08, 24]} />
        <meshStandardMaterial color="#111118" roughness={0.3} metalness={0.6} />
      </mesh>
    </group>
  )
}

function Headphones() {
  return (
    <group position={[-1.15, 0.62, -0.15]} rotation={[0.1, 0.4, 0]}>
      <mesh>
        <torusGeometry args={[0.22, 0.035, 16, 48, Math.PI]} />
        <meshStandardMaterial color="#2b2b36" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[-0.22, -0.05, 0]} rotation={[0, 0, 0.15]}>
        <capsuleGeometry args={[0.08, 0.1, 8, 16]} />
        <meshStandardMaterial color="#1f1f28" roughness={0.5} />
      </mesh>
      <mesh position={[0.22, -0.05, 0]} rotation={[0, 0, -0.15]}>
        <capsuleGeometry args={[0.08, 0.1, 8, 16]} />
        <meshStandardMaterial color="#1f1f28" roughness={0.5} />
      </mesh>
    </group>
  )
}

function Mug() {
  return (
    <group position={[0.95, -0.28, 0.45]}>
      <mesh>
        <cylinderGeometry args={[0.12, 0.1, 0.22, 24]} />
        <meshStandardMaterial color="#f3f4f6" roughness={0.35} />
      </mesh>
      <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.07, 0.018, 12, 24]} />
        <meshStandardMaterial color="#e5e7eb" roughness={0.4} />
      </mesh>
    </group>
  )
}

function Phone() {
  return (
    <RoundedBox
      args={[0.22, 0.02, 0.42]}
      radius={0.02}
      position={[0.55, -0.42, 0.55]}
      rotation={[0, 0.5, 0]}
    >
      <meshStandardMaterial color="#111118" roughness={0.3} metalness={0.5} />
    </RoundedBox>
  )
}

function Knob() {
  return (
    <group position={[1.15, -0.38, 0.15]}>
      <mesh>
        <cylinderGeometry args={[0.12, 0.12, 0.08, 32]} />
        <meshStandardMaterial color="#2a2a35" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.03, 24]} />
        <meshStandardMaterial color="#9b5cff" emissive="#7c3aed" emissiveIntensity={0.8} />
      </mesh>
    </group>
  )
}

function HangingHeadphones() {
  return (
    <group position={[0.75, 0.15, -0.15]} rotation={[0.2, -0.8, 0.3]}>
      <mesh>
        <torusGeometry args={[0.14, 0.02, 12, 36, Math.PI]} />
        <meshStandardMaterial color="#262633" roughness={0.45} />
      </mesh>
      <mesh position={[-0.14, -0.04, 0]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#1a1a22" />
      </mesh>
      <mesh position={[0.14, -0.04, 0]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#1a1a22" />
      </mesh>
    </group>
  )
}

function NeonRing() {
  const ref = useRef<Mesh>(null)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.15
  })

  return (
    <mesh ref={ref} position={[-1.6, -0.9, 0.8]} rotation={[Math.PI / 2.4, 0.2, 0]}>
      <torusGeometry args={[0.9, 0.01, 8, 64, Math.PI * 1.2]} />
      <meshBasicMaterial color="#9b5cff" transparent opacity={0.55} />
    </mesh>
  )
}

export default function DeskScene() {
  const group = useRef<Group>(null)
  const mouse = useMemo(() => new THREE.Vector2(), [])

  useFrame((state) => {
    mouse.x = state.pointer.x
    mouse.y = state.pointer.y
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      mouse.x * 0.25,
      0.05,
    )
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -mouse.y * 0.12,
      0.05,
    )
  })

  return (
    <>
      <color attach="background" args={['#050508']} />
      <fog attach="fog" args={['#050508', 6, 14]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 3]} intensity={1.1} color="#dbeafe" />
      <pointLight position={[-1.1, 0.2, 0.4]} intensity={8} distance={4} color="#9b5cff" />
      <pointLight position={[0.3, 0.5, 0.6]} intensity={5} distance={3.5} color="#4cc9f0" />
      <spotLight
        position={[2, 4, 2]}
        angle={0.4}
        penumbra={0.6}
        intensity={1.2}
        color="#c4b5fd"
      />

      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.35}>
        <group ref={group} position={[0.2, 0.1, 0]} rotation={[0.15, -0.55, 0]} scale={1.05}>
          <Desk />
          <Laptop />
          <Tower />
          <Headphones />
          <HangingHeadphones />
          <Mug />
          <Phone />
          <Knob />
        </group>
      </Float>

      <NeonRing />
      <ContactShadows
        position={[0, -1.05, 0]}
        opacity={0.55}
        scale={10}
        blur={2.5}
        far={4}
        color="#000000"
      />
      <Environment preset="city" environmentIntensity={0.25} />
    </>
  )
}
