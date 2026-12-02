import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  RoundedBox,
} from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group } from 'three'
import * as THREE from 'three'

function MacBook() {
  const screenLight = useRef<THREE.PointLight>(null)

  useFrame(({ clock }) => {
    if (!screenLight.current) return
    screenLight.current.intensity = 2.2 + Math.sin(clock.elapsedTime * 2.2) * 0.15
  })

  return (
    <group position={[0, 0, 0]} rotation={[0.05, -0.38, 0]} scale={0.92}>
      {/* Chassis base — Space Gray */}
      <RoundedBox args={[2.2, 0.055, 1.45]} radius={0.045} smoothness={8} position={[0, 0, 0]}>
        <meshPhysicalMaterial
          color="#8e9096"
          metalness={1}
          roughness={0.22}
          clearcoat={0.55}
          clearcoatRoughness={0.2}
        />
      </RoundedBox>

      {/* Top plate edge highlight */}
      <RoundedBox args={[2.16, 0.01, 1.41]} radius={0.035} position={[0, 0.03, 0]}>
        <meshPhysicalMaterial color="#a3a6ad" metalness={0.95} roughness={0.28} />
      </RoundedBox>

      {/* Dark palm rest / keyboard deck */}
      <RoundedBox args={[2.05, 0.015, 1.3]} radius={0.02} position={[0, 0.038, 0.02]}>
        <meshStandardMaterial color="#1b1c20" roughness={0.55} metalness={0.25} />
      </RoundedBox>

      {/* Keys */}
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 13 }).map((__, col) => {
          const w = row === 4 && col === 6 ? 0.28 : 0.105
          if (row === 4 && (col < 4 || col > 8)) return null
          return (
            <RoundedBox
              key={`${row}-${col}`}
              args={[w, 0.014, 0.085]}
              radius={0.008}
              position={[
                row === 4 ? 0 : -0.72 + col * 0.12,
                0.052,
                -0.32 + row * 0.105,
              ]}
            >
              <meshStandardMaterial color="#2c2e35" roughness={0.4} metalness={0.15} />
            </RoundedBox>
          )
        }),
      )}

      {/* Trackpad */}
      <RoundedBox args={[0.78, 0.008, 0.48]} radius={0.025} position={[0, 0.048, 0.4]}>
        <meshPhysicalMaterial
          color="#9b9ea6"
          metalness={0.85}
          roughness={0.3}
          clearcoat={0.4}
        />
      </RoundedBox>

      {/* Notch / speaker grill lines */}
      {[-0.55, -0.5, -0.45, 0.45, 0.5, 0.55].map((x) => (
        <mesh key={x} position={[x, 0.045, -0.58]}>
          <boxGeometry args={[0.03, 0.004, 0.01]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      ))}

      {/* Lid + display */}
      <group position={[0, 0.02, -0.7]} rotation={[-0.28, 0, 0]}>
        <RoundedBox args={[2.2, 1.4, 0.045]} radius={0.045} smoothness={8} position={[0, 0.7, 0]}>
          <meshPhysicalMaterial
            color="#6f7278"
            metalness={1}
            roughness={0.2}
            clearcoat={0.5}
            clearcoatRoughness={0.18}
          />
        </RoundedBox>

        {/* Inner bezel */}
        <RoundedBox args={[2.08, 1.28, 0.02]} radius={0.02} position={[0, 0.7, 0.028]}>
          <meshStandardMaterial color="#0b0b0d" roughness={0.45} />
        </RoundedBox>

        {/* Screen glass */}
        <mesh position={[0, 0.7, 0.042]}>
          <planeGeometry args={[1.92, 1.14]} />
          <meshStandardMaterial
            color="#ffb774"
            emissive="#ff7a18"
            emissiveIntensity={1.35}
            toneMapped={false}
            roughness={0.15}
            metalness={0.1}
          />
        </mesh>

        {/* Fake IDE chrome */}
        <mesh position={[0, 1.2, 0.045]}>
          <planeGeometry args={[1.92, 0.12]} />
          <meshBasicMaterial color="#1c1410" transparent opacity={0.55} />
        </mesh>
        {[-0.7, -0.55, -0.4].map((x, i) => (
          <mesh key={x} position={[x, 1.2, 0.048]}>
            <circleGeometry args={[0.025, 16]} />
            <meshBasicMaterial color={['#ff5f57', '#febc2e', '#28c840'][i]} />
          </mesh>
        ))}

        {/* Code lines */}
        {[0.35, 0.22, 0.09, -0.04, -0.17, -0.3, -0.43].map((y, i) => (
          <mesh key={y} position={[-0.42 + (i % 3) * 0.05, 0.7 + y, 0.048]}>
            <planeGeometry args={[0.85 - (i % 4) * 0.12, 0.04]} />
            <meshBasicMaterial
              color={i % 3 === 0 ? '#ffd7a8' : i % 3 === 1 ? '#ffe8c8' : '#fff7ed'}
              transparent
              opacity={0.5}
            />
          </mesh>
        ))}

        {/* Webcam */}
        <mesh position={[0, 1.28, 0.04]}>
          <circleGeometry args={[0.016, 16]} />
          <meshStandardMaterial color="#111" metalness={0.6} />
        </mesh>

        <pointLight
          ref={screenLight}
          position={[0, 0.55, 0.35]}
          color="#ff9b4a"
          intensity={2.1}
          distance={3.2}
          decay={2}
        />
      </group>
    </group>
  )
}

function CoffeeCup() {
  return (
    <group position={[1.05, 0.02, 0.48]} rotation={[0, 0.55, 0]} scale={1.05}>
      {/* Saucer */}
      <mesh position={[0, -0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.28, 48]} />
        <meshPhysicalMaterial color="#f8fafc" roughness={0.28} clearcoat={0.5} />
      </mesh>
      <mesh position={[0, -0.115, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.02, 48]} />
        <meshPhysicalMaterial color="#e2e8f0" roughness={0.35} />
      </mesh>

      {/* Cup */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.155, 0.13, 0.26, 64]} />
        <meshPhysicalMaterial
          color="#fafafa"
          roughness={0.2}
          metalness={0.05}
          clearcoat={0.7}
          clearcoatRoughness={0.15}
        />
      </mesh>

      {/* Inner */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.14, 0.12, 0.24, 64]} />
        <meshStandardMaterial color="#292524" roughness={0.8} side={THREE.BackSide} />
      </mesh>

      {/* Coffee */}
      <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.125, 48]} />
        <meshStandardMaterial color="#3d2317" roughness={0.25} metalness={0.05} />
      </mesh>

      {/* Foam ring */}
      <mesh position={[0, 0.122, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.07, 0.11, 32]} />
        <meshStandardMaterial color="#d6c3b0" roughness={0.6} transparent opacity={0.7} />
      </mesh>

      {/* Handle */}
      <mesh position={[0.175, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.085, 0.02, 16, 40, Math.PI]} />
        <meshPhysicalMaterial color="#f8fafc" roughness={0.25} clearcoat={0.5} />
      </mesh>

      {/* Steam */}
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          position={[-0.04 + i * 0.035, 0.26 + i * 0.05, 0.01]}
          rotation={[0.15, 0, i * 0.2]}
        >
          <capsuleGeometry args={[0.012, 0.07, 4, 8]} />
          <meshBasicMaterial color="#f1f5f9" transparent opacity={0.14 - i * 0.03} />
        </mesh>
      ))}
    </group>
  )
}

function WiredHeadphones() {
  const cable = useMemo(() => {
    const points = [
      new THREE.Vector3(0.26, -0.12, 0.02),
      new THREE.Vector3(0.42, -0.2, 0.15),
      new THREE.Vector3(0.35, -0.28, 0.4),
      new THREE.Vector3(0.1, -0.3, 0.55),
      new THREE.Vector3(-0.2, -0.28, 0.45),
      new THREE.Vector3(-0.35, -0.26, 0.25),
      new THREE.Vector3(-0.2, -0.24, 0.05),
      new THREE.Vector3(0.05, -0.25, -0.05),
    ]
    return new THREE.CatmullRomCurve3(points)
  }, [])

  return (
    <group position={[-0.95, 0.16, 0.35]} rotation={[0.25, 0.55, 0.08]} scale={1.05}>
      {/* Headband metal */}
      <mesh>
        <torusGeometry args={[0.3, 0.028, 20, 64, Math.PI]} />
        <meshPhysicalMaterial
          color="#d4d4d8"
          metalness={0.95}
          roughness={0.18}
          clearcoat={0.4}
        />
      </mesh>

      {/* Soft padding on band */}
      <mesh>
        <torusGeometry args={[0.3, 0.018, 12, 48, Math.PI]} />
        <meshStandardMaterial color="#27272a" roughness={0.75} />
      </mesh>

      {/* Left cup */}
      <group position={[-0.3, -0.1, 0]} rotation={[0.2, 0, 0.25]}>
        <mesh>
          <cylinderGeometry args={[0.14, 0.14, 0.08, 40]} />
          <meshPhysicalMaterial color="#18181b" metalness={0.45} roughness={0.3} clearcoat={0.3} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0.03, 0, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.035, 40]} />
          <meshStandardMaterial color="#3f3f46" roughness={0.9} />
        </mesh>
        {/* Accent ring */}
        <mesh position={[0, 0.05, 0]}>
          <torusGeometry args={[0.09, 0.01, 12, 40]} />
          <meshStandardMaterial
            color="#ff9b4a"
            emissive="#ff7a18"
            emissiveIntensity={0.75}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Right cup */}
      <group position={[0.3, -0.1, 0]} rotation={[0.2, 0, -0.25]}>
        <mesh>
          <cylinderGeometry args={[0.14, 0.14, 0.08, 40]} />
          <meshPhysicalMaterial color="#18181b" metalness={0.45} roughness={0.3} clearcoat={0.3} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.03, 0, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.035, 40]} />
          <meshStandardMaterial color="#3f3f46" roughness={0.9} />
        </mesh>
      </group>

      {/* Wired cable coiled on desk */}
      <mesh>
        <tubeGeometry args={[cable, 100, 0.009, 8, false]} />
        <meshStandardMaterial color="#09090b" roughness={0.55} />
      </mesh>

      {/* 3.5mm jack */}
      <group position={[0.05, -0.25, -0.08]} rotation={[0.4, 0.2, 1.2]}>
        <mesh>
          <cylinderGeometry args={[0.012, 0.012, 0.05, 12]} />
          <meshStandardMaterial color="#a1a1aa" metalness={1} roughness={0.15} />
        </mesh>
        <mesh position={[0, 0.035, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.03, 12]} />
          <meshStandardMaterial color="#d4d4d8" metalness={1} roughness={0.1} />
        </mesh>
      </group>
    </group>
  )
}

function DeskSurface() {
  return (
    <RoundedBox
      args={[3.4, 0.08, 2.2]}
      radius={0.06}
      smoothness={4}
      position={[0, -0.24, 0.05]}
    >
      <meshPhysicalMaterial
        color="#1a1b22"
        metalness={0.55}
        roughness={0.35}
        clearcoat={0.45}
        clearcoatRoughness={0.25}
      />
    </RoundedBox>
  )
}

export default function DeskScene() {
  const group = useRef<Group>(null)

  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      state.pointer.x * 0.18,
      0.04,
    )
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -state.pointer.y * 0.08,
      0.04,
    )
  })

  return (
    <>
      <ambientLight intensity={0.32} />
      <directionalLight position={[4, 5, 2]} intensity={1.35} color="#fff7ed" />
      <directionalLight position={[-3, 2, -1]} intensity={0.55} color="#ff9b4a" />
      <pointLight position={[-1.1, 0.5, 0.5]} intensity={2.4} distance={4} color="#ff7a18" />
      <spotLight
        position={[2, 4, 3]}
        angle={0.4}
        penumbra={0.75}
        intensity={1.5}
        color="#ffe7d1"
      />

      <Float speed={1} rotationIntensity={0.05} floatIntensity={0.22}>
        <group ref={group} position={[0, -0.05, 0]} rotation={[0.2, -0.25, 0]} scale={1.05}>
          <DeskSurface />
          <MacBook />
          <CoffeeCup />
          <WiredHeadphones />
        </group>
      </Float>

      <ContactShadows
        position={[0, -1.15, 0]}
        opacity={0.7}
        scale={14}
        blur={2.6}
        far={5.5}
        color="#000"
      />

      <Environment resolution={256}>
        <Lightformer intensity={2} color="#ff9b4a" form="ring" scale={5} position={[-4, 1, -1]} />
        <Lightformer intensity={1.5} color="#ffe7d1" form="rect" scale={[5, 2]} position={[4, 2, 1]} />
        <Lightformer intensity={0.9} color="#fff" scale={10} position={[0, 5, -2]} />
      </Environment>
    </>
  )
}
