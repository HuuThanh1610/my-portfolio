import { TECH } from '@/constants'

export default function Tech() {
  return (
    <section id="tech" className="section-pad">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-neon-cyan">
        Stack
      </p>
      <h2 className="font-display text-4xl font-bold md:text-5xl">Technologies</h2>
      <div className="mt-10 flex flex-wrap gap-3">
        {TECH.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-panel-soft px-4 py-2 text-sm font-medium text-white transition hover:border-neon-purple/50 hover:text-neon-purple"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}
