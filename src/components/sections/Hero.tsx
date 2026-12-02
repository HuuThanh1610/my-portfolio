import { lazy, Suspense, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { HERO } from '@/constants'

const HeroCanvas = lazy(() => import('@/components/canvas/HeroCanvas'))

export default function Hero() {
  const copyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!copyRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-item]', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      })
    }, copyRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden pt-16">
      <div className="section-pad grid min-h-[calc(100vh-4rem)] items-center gap-10 lg:grid-cols-2 lg:gap-6">
        <div ref={copyRef} className="relative z-10 max-w-xl">
          <p data-hero-item className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-neon-cyan">
            {HERO.role}
          </p>
          <h1
            data-hero-item
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-glow md:text-6xl lg:text-7xl"
          >
            {HERO.title}
          </h1>
          <div data-hero-item className="mt-6">
            <span className="badge-glow inline-flex rounded-full bg-neon-violet/25 px-4 py-2 text-sm font-semibold text-white">
              {HERO.subtitle}
            </span>
          </div>
          <p data-hero-item className="mt-6 text-base leading-relaxed text-muted md:text-lg">
            {HERO.tagline}
          </p>
          <div data-hero-item className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-neon-purple px-5 py-3 text-sm font-semibold text-white transition hover:bg-neon-violet"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-neon-cyan/50 hover:text-neon-cyan"
            >
              Contact me
            </a>
          </div>
        </div>

        <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[560px]">
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.22),transparent_65%)] blur-2xl" />
          <Suspense fallback={null}>
            <HeroCanvas />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
