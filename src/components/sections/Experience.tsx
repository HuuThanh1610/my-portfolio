import { EXPERIENCES } from '@/constants'

export default function Experience() {
  return (
    <section id="work" className="section-pad">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-neon-cyan">
        What I have done so far
      </p>
      <h2 className="font-display text-4xl font-bold md:text-5xl">Work Experience</h2>

      <ol className="relative mt-12 space-y-8 border-l border-neon-purple/30 pl-8">
        {EXPERIENCES.map((job) => (
          <li key={`${job.company}-${job.title}`} className="relative">
            <span className="absolute -left-[2.4rem] top-1.5 h-3.5 w-3.5 rounded-full bg-neon-purple shadow-[0_0_16px_rgba(155,92,255,0.8)]" />
            <div className="rounded-2xl border border-white/8 bg-panel-soft/60 p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold">{job.title}</h3>
                <span className="text-sm text-neon-cyan">{job.date}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-neon-purple">{job.company}</p>
              <ul className="mt-4 space-y-2">
                {job.points.map((point) => (
                  <li key={point} className="text-sm leading-relaxed text-muted">
                    • {point}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
