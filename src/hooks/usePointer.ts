import { useEffect, useRef } from 'react'

type Pointer = { x: number; y: number; nx: number; ny: number }

export function usePointer(enabled = true) {
  const pointer = useRef<Pointer>({ x: 0, y: 0, nx: 0, ny: 0 })

  useEffect(() => {
    if (!enabled) return

    const onMove = (event: PointerEvent) => {
      const x = event.clientX
      const y = event.clientY
      pointer.current = {
        x,
        y,
        nx: x / window.innerWidth - 0.5,
        ny: y / window.innerHeight - 0.5,
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled])

  return pointer
}
