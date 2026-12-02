import { PROJECTS } from '@/constants'

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-neon-purple">
        My work
      </p>
      <h2 className="font-display text-4xl font-bold md:text-5xl">Projects</h2>
      <p className="mt-5 max-w-2xl text-muted">
        Selected builds that mix product UI, motion, and interactive 3D.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <article
            key={project.name}
            className="group overflow-hidden rounded-2xl border border-white/8 bg-panel/80 transition hover:border-neon-purple/40 hover:shadow-[0_0_40px_rgba(124,58,237,0.15)]"
          >
            <div className="relative h-40 bg-gradient-to-br from-neon-violet/30 via-ink-soft to-neon-cyan/20">
              <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:24px_24px]" />
            </div>
            <div className="p-5">
              <h3 className="font-display text-xl font-semibold group-hover:text-neon-cyan">
                {project.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-neon-purple"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
