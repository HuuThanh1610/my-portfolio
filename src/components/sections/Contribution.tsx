import { useEffect, useMemo, useState } from 'react'
import { CONTRIBUTION, GITHUB } from '@/constants'

type Day = {
  date: string
  count: number
  level: number
}

type ContributionPayload = {
  total: Record<string, number>
  contributions: Day[]
}

const COLORS = ['#1a1c18', '#3f5a12', '#6f8f1e', '#b4d333', '#d4f06a']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const CELL = 16
const GAP = 4
const STRIDE = CELL + GAP

function parseLocalDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** Pad so columns start on Sunday, matching GitHub. */
function alignDays(days: Day[]) {
  if (!days.length) return [] as (Day | null)[]
  const lead = parseLocalDate(days[0].date).getDay()
  return [...Array<Day | null>(lead).fill(null), ...days]
}

function monthLabelPositions(cells: (Day | null)[]) {
  const raw: { week: number; label: string }[] = []
  let lastMonth = -1

  cells.forEach((day, i) => {
    if (!day) return
    const month = parseLocalDate(day.date).getMonth()
    if (month === lastMonth) return
    lastMonth = month
    raw.push({ week: Math.floor(i / 7), label: MONTHS[month] })
  })

  // Drop labels that would collide (~2 weeks min between starts)
  const visible: { week: number; label: string }[] = []
  for (const item of raw) {
    const prev = visible[visible.length - 1]
    if (!prev || item.week - prev.week >= 2) visible.push(item)
  }
  return visible
}

async function fetchMeta() {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB.username}`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = (await res.json()) as ContributionPayload
  const years = Object.keys(data.total)
    .map(Number)
    .filter((y) => !Number.isNaN(y))
    .sort((a, b) => b - a)
  return { years, totals: data.total }
}

async function fetchYear(year: number, signal?: AbortSignal) {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${GITHUB.username}?y=${year}`,
    { signal },
  )
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return (await res.json()) as ContributionPayload
}

export default function Contribution() {
  const currentYear = new Date().getFullYear()
  const [years, setYears] = useState<number[]>([])
  const [selectedYear, setSelectedYear] = useState<number>(currentYear)
  const [totals, setTotals] = useState<Record<string, number>>({})
  const [days, setDays] = useState<Day[]>([])
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function boot() {
      try {
        setLoading(true)
        setError(false)
        const meta = await fetchMeta()
        if (cancelled) return
        const list = meta.years.length ? meta.years : [currentYear]
        const initial = list.includes(currentYear) ? currentYear : list[0]
        setYears(list)
        setTotals(meta.totals)
        setSelectedYear(initial)
        setReady(true)
      } catch {
        if (!cancelled) {
          setError(true)
          setLoading(false)
        }
      }
    }

    void boot()
    return () => {
      cancelled = true
    }
  }, [currentYear])

  useEffect(() => {
    if (!ready) return
    const controller = new AbortController()

    async function loadYear() {
      try {
        setLoading(true)
        setError(false)
        const data = await fetchYear(selectedYear, controller.signal)
        setDays(data.contributions ?? [])
        setTotals((prev) => ({ ...prev, ...data.total }))
        setLoading(false)
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        setError(true)
        setLoading(false)
      }
    }

    void loadYear()
    return () => controller.abort()
  }, [ready, selectedYear])

  const cells = useMemo(() => alignDays(days), [days])
  const monthLabels = useMemo(() => monthLabelPositions(cells), [cells])
  const weekCount = Math.ceil(cells.length / 7) || 0
  const total = totals[String(selectedYear)] ?? days.reduce((sum, d) => sum + d.count, 0)

  return (
    <section id="work" className="section-y">
      <div className="panel relative overflow-hidden p-4 sm:p-6 md:p-8">
        <div className="pointer-events-none absolute inset-x-10 bottom-0 h-24 bg-[radial-gradient(circle,rgba(61,220,132,0.18),transparent_70%)] blur-2xl" />

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="display text-[1.65rem] uppercase leading-tight sm:text-3xl md:text-4xl">
              {CONTRIBUTION.titleLead}{' '}
              <span className="serif-italic inline-block align-baseline normal-case">
                {CONTRIBUTION.titleAccent}
              </span>
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted">{CONTRIBUTION.body}</p>
          </div>
          <span className="pill">
            {error && 'Unavailable'}
            {!error && `${total.toLocaleString()} contributions in ${selectedYear}`}
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
          <div className="min-w-0 flex-1 overflow-x-auto">
            {loading && days.length === 0 && !error && (
              <div className="h-[148px] animate-pulse rounded-xl bg-white/5" />
            )}

            {error && (
              <p className="py-10 text-sm text-muted">
                Couldn’t load GitHub activity right now.{' '}
                <a href={GITHUB.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                  Open profile
                </a>
              </p>
            )}

            {!error && days.length > 0 && (
              <div
                className={`relative w-full max-w-full ${loading ? 'opacity-55' : ''}`}
                style={{ width: Math.max(weekCount * STRIDE - GAP, 0) }}
              >
                <div className="relative mb-2.5 h-5 overflow-hidden text-[11px] uppercase tracking-[0.14em] text-muted">
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.label}-${m.week}`}
                      className="absolute top-0 whitespace-nowrap"
                      style={{ left: m.week * STRIDE }}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                <div
                  className="grid"
                  style={{
                    width: Math.max(weekCount * STRIDE - GAP, 0),
                    gridTemplateRows: `repeat(7, ${CELL}px)`,
                    gridAutoFlow: 'column',
                    gridAutoColumns: `${CELL}px`,
                    gap: GAP,
                  }}
                >
                  {cells.map((day, i) =>
                    day ? (
                      <span
                        key={day.date}
                        className="rounded-[4px]"
                        style={{
                          width: CELL,
                          height: CELL,
                          background: COLORS[Math.min(day.level, COLORS.length - 1)],
                        }}
                        title={`${day.date}: ${day.count} contribution${day.count === 1 ? '' : 's'}`}
                      />
                    ) : (
                      <span
                        key={`pad-${i}`}
                        className="rounded-[4px] opacity-0"
                        style={{ width: CELL, height: CELL }}
                        aria-hidden
                      />
                    ),
                  )}
                </div>
              </div>
            )}
          </div>

          {years.length > 0 && (
            <div className="flex shrink-0 gap-2 overflow-x-auto lg:w-20 lg:flex-col lg:gap-1.5 lg:overflow-visible">
              {years.map((year) => {
                const active = year === selectedYear
                return (
                  <button
                    key={year}
                    type="button"
                    onClick={() => setSelectedYear(year)}
                    className={`rounded-md px-3 py-1.5 text-left text-sm font-semibold transition lg:w-full ${
                      active
                        ? 'bg-lime/20 text-lime shadow-[inset_0_0_0_1px_rgba(180,211,51,0.35)]'
                        : 'text-muted hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {year}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
          <a
            href={GITHUB.url}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-white transition hover:text-lime"
          >
            Explore GitHub ↗
          </a>
          <div className="flex items-center gap-2 text-xs text-muted">
            Less
            {COLORS.map((c) => (
              <span key={c} className="h-3 w-3 rounded-[3px]" style={{ background: c }} />
            ))}
            More
          </div>
        </div>
      </div>
    </section>
  )
}
