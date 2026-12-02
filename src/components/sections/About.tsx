import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ABOUT } from '@/constants'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.from('[data-about-card]', {
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 75%',
        },
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={ref} className="section-pad">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-neon-purple">
        Introduction
      </p>
      <h2 className="font-display text-4xl font-bold md:text-5xl">{ABOUT.heading}</h2>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
        {ABOUT.body}
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ABOUT.cards.map((card) => (
          <article
            key={card.title}
            data-about-card
            className="rounded-2xl border border-white/8 bg-panel/70 p-5 shadow-[0_0_40px_rgba(124,58,237,0.08)] backdrop-blur"
          >
            <div className="mb-4 h-1 w-10 rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan" />
            <h3 className="font-display text-xl font-semibold">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
