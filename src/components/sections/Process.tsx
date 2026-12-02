import { PROCESS } from '@/constants'

export default function Process() {
  return (
    <section id="process" className="section-y">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        <div>
          <h2 className="display text-[1.85rem] uppercase leading-[1.1] sm:text-4xl md:text-5xl md:leading-[1.05]">
            Solid systems.{' '}
            <span className="serif-italic normal-case">Built together.</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            A simple loop I follow on every project — from first question to a working release.
          </p>
          <p className="mt-8 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-dashed border-accent/50 px-3 py-2 text-[11px] text-accent sm:gap-3 sm:px-4 sm:text-sm">
            Idea → Discover → Design → Build → Verify → Ship
          </p>
        </div>

        <ol>
          {PROCESS.map((item, index) => (
            <li
              key={item.step}
              className={`flex gap-4 py-5 ${
                index < PROCESS.length - 1 ? 'border-b border-white/8' : ''
              }`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/40 text-xs font-bold text-accent">
                {item.step}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="display text-xl uppercase tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
