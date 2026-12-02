import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PROJECT_TECH_FILTERS, PROJECTS } from '@/constants'

export default function Projects() {
  const [filter, setFilter] = useState<(typeof PROJECT_TECH_FILTERS)[number]>('All')

  const visible = useMemo(
    () =>
      filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter)),
    [filter],
  )

  return (
    <section id="projects" className="section-y">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="display text-[1.85rem] uppercase leading-tight sm:text-4xl md:text-5xl">
            Selected work.{' '}
            <span className="serif-italic normal-case">Built to last.</span>
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {PROJECT_TECH_FILTERS.map((tech) => {
            const active = filter === tech
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setFilter(tech)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-white text-ink'
                    : 'border border-white/10 text-muted hover:text-white'
                }`}
              >
                {tech}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project, index) => (
          <article key={project.name} className="panel group overflow-hidden">
            <div
              className={`relative h-48 ${
                index % 3 === 0
                  ? 'bg-gradient-to-br from-[#2a2118] via-panel to-[#1a2a22]'
                  : index % 3 === 1
                    ? 'bg-gradient-to-br from-[#1a1f2a] via-panel to-[#2a1f18]'
                    : 'bg-gradient-to-br from-[#221a2a] via-panel to-[#1a2218]'
              }`}
            >
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:22px_22px]" />
              <span className="absolute left-4 top-4 pill">{project.tags[0]}</span>
            </div>
            <div className="p-5">
              <h3 className="display text-2xl uppercase tracking-tight">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white transition hover:text-accent"
                >
                  <span>{project.name}</span>
                  <ArrowUpRight size={18} strokeWidth={2.4} className="shrink-0" />
                </a>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/8 px-2.5 py-1 text-[11px] text-muted"
                  >
                    {tag}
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
