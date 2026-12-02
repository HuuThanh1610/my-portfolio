import { ABOUT } from '@/constants'

export default function About() {
  return (
    <section id="about" className="section-y">
      <p className="eyebrow inline-flex items-center gap-2">
        <span className="h-1.5 w-1.5 shrink-0 rounded-sm bg-lime" />
        {ABOUT.label}
      </p>

      <p className="display mt-6 max-w-5xl text-[1.65rem] uppercase leading-[1.22] tracking-[-0.035em] sm:mt-8 sm:text-[2.1rem] md:text-5xl md:leading-[1.12] lg:text-[3.5rem] lg:leading-[1.08]">
        {ABOUT.manifesto.map((part, i) =>
          part.strong ? (
            <span
              key={i}
              className="bg-gradient-to-b from-white via-white to-white/78 bg-clip-text text-transparent"
            >
              {part.text}
            </span>
          ) : (
            <span key={i} className="font-semibold text-white/28">
              {part.text}
            </span>
          ),
        )}
      </p>
    </section>
  )
}
