import { useEffect, useRef } from 'react'
import { usePointer } from '@/hooks/usePointer'

export default function InteractiveBackground() {
  const stageRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const pointer = usePointer(true)
  const smooth = useRef({ x: 0, y: 0, nx: 0, ny: 0 })

  useEffect(() => {
    let raf = 0
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const tick = () => {
      const target = pointer.current
      smooth.current.x += (target.x - smooth.current.x) * 0.09
      smooth.current.y += (target.y - smooth.current.y) * 0.09
      smooth.current.nx += (target.nx - smooth.current.nx) * 0.07
      smooth.current.ny += (target.ny - smooth.current.ny) * 0.07

      const { x, y, nx, ny } = smooth.current

      if (!reduced) {
        if (glowRef.current) {
          glowRef.current.style.transform = `translate3d(${x - 240}px, ${y - 240}px, 0)`
        }
        if (stageRef.current) {
          stageRef.current.style.setProperty('--mx', `${nx * 28}px`)
          stageRef.current.style.setProperty('--my', `${ny * 20}px`)
        }
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [pointer])

  return (
    <div ref={stageRef} className="bg-stage" aria-hidden>
      <div className="bg-blob bg-blob-lime" style={{ transform: 'translate3d(var(--mx, 0), var(--my, 0), 0)' }} />
      <div
        className="bg-blob bg-blob-cyan"
        style={{ transform: 'translate3d(calc(var(--mx, 0) * -0.7), calc(var(--my, 0) * 0.8), 0)' }}
      />
      <div
        className="bg-blob bg-blob-cyan-soft"
        style={{ transform: 'translate3d(calc(var(--mx, 0) * 0.5), calc(var(--my, 0) * -0.6), 0)' }}
      />
      <div
        className="bg-blob bg-blob-amber"
        style={{ transform: 'translate3d(calc(var(--mx, 0) * -0.9), calc(var(--my, 0) * 0.4), 0)' }}
      />
      <div className="bg-blob bg-blob-bottom" />
      <div className="bg-scan" />
      <div className="bg-sand" />
      <div ref={glowRef} className="bg-cursor-glow" />
    </div>
  )
}
