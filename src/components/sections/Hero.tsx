import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
} from 'react'
import gsap from 'gsap'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { FaJava } from 'react-icons/fa'
import {
  SiDocker,
  SiGit,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiTypescript,
} from 'react-icons/si'
import { HERO, TECH, WHAT_I_DO } from '@/constants'

const TECH_ICONS: Record<
  (typeof TECH)[number],
  { Icon: ComponentType<{ size?: number; className?: string; style?: CSSProperties }>; color: string }
> = {
  Java: { Icon: FaJava, color: '#F89820' },
  'Spring Boot': { Icon: SiSpringboot, color: '#6DB33F' },
  'Node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  TypeScript: { Icon: SiTypescript, color: '#3178C6' },
  React: { Icon: SiReact, color: '#61DAFB' },
  PostgreSQL: { Icon: SiPostgresql, color: '#4169E1' },
  MongoDB: { Icon: SiMongodb, color: '#47A248' },
  Redis: { Icon: SiRedis, color: '#DC382D' },
  Docker: { Icon: SiDocker, color: '#2496ED' },
  Git: { Icon: SiGit, color: '#F05032' },
}

const TECH_LOOP = [...TECH, ...TECH]
const TYPE_TEXT = HERO.line2.toUpperCase()

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [typed, setTyped] = useState('')
  const [typingDone, setTypingDone] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const items = ref.current.querySelectorAll('[data-hero]')
    const ctx = gsap.context(() => {
      gsap.set(items, { y: 24, opacity: 0 })
      gsap.to(items, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(TYPE_TEXT)
      setTypingDone(true)
      return
    }

    let i = 0
    let timer: ReturnType<typeof setTimeout>
    let cancelled = false
    let mode: 'type' | 'hold' | 'delete' = 'type'

    const charDelay = (ch: string) => {
      if (ch === ' ' || ch === ',') return 90 + Math.random() * 50
      if (Math.random() < 0.08) return 200 + Math.random() * 140
      return 70 + Math.random() * 55
    }

    const tick = () => {
      if (cancelled) return

      if (mode === 'type') {
        if (i < TYPE_TEXT.length) {
          const next = TYPE_TEXT[i]
          i += 1
          setTyped(TYPE_TEXT.slice(0, i))
          setTypingDone(false)
          // Nghỉ sau "HAPPY CODE" rồi mới gõ tiếp ", HAPPY LIFE"
          const delay =
            TYPE_TEXT.slice(0, i) === 'HAPPY CODE'
              ? 650 + Math.random() * 200
              : charDelay(next)
          timer = setTimeout(tick, delay)
          return
        }
        mode = 'hold'
        setTypingDone(true)
        timer = setTimeout(tick, 2400)
        return
      }

      if (mode === 'hold') {
        mode = 'delete'
        setTypingDone(false)
        timer = setTimeout(tick, 180)
        return
      }

      if (i > 0) {
        i -= 1
        setTyped(TYPE_TEXT.slice(0, i))
        timer = setTimeout(tick, 28 + Math.random() * 22)
        return
      }

      mode = 'type'
      timer = setTimeout(tick, 480)
    }

    timer = setTimeout(tick, 700)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [])

  return (
    <section id="hero" ref={ref} className="section-y pt-2">
      {/* Headline cluster */}
      <div className="relative mx-auto max-w-3xl text-center">
        <div className="relative">
          <h1 data-hero className="display text-[2.55rem] leading-[0.95] sm:text-6xl md:text-7xl lg:text-[6rem]">
            <span className="inline-flex items-center justify-center gap-2 sm:gap-3">
              <span className="inline-block origin-bottom animate-[wave_1.6s_ease-in-out_infinite] text-3xl sm:text-4xl md:text-5xl">
                👋
              </span>
              {HERO.headlineTop}
            </span>
            <br />
            <span className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {HERO.headlineBottom}
              <span
                className="headline-spark relative inline-flex translate-y-2 items-end gap-0.5 text-xl sm:translate-y-3 sm:text-2xl md:translate-y-4 md:text-3xl"
                aria-hidden
              >
                <span className="spark-a inline-block">✨</span>
                <span className="spark-b absolute -right-2 -top-2 inline-block text-sm md:text-base">✦</span>
                <span className="spark-c absolute -bottom-1 left-3 inline-block text-[10px] text-accent md:text-xs">✧</span>
              </span>
            </span>
          </h1>

          {/* Badge + arrow: gốc badge → đầu chỉ "Software" */}
          <div className="pointer-events-none absolute right-0 top-[48%] z-10 hidden sm:block md:-right-4 lg:-right-10">
            <svg
              className="absolute -left-16 -top-14 h-20 w-24 origin-bottom-right -rotate-[38deg] text-white/75"
              viewBox="0 0 100 120"
              fill="none"
              aria-hidden
              style={{ filter: 'drop-shadow(1px 1px 0 rgba(0,0,0,0.3))' }}
            >
              <path
                d="M 82 102 C 58 90, 28 66, 32 28"
                stroke="currentColor"
                strokeOpacity="0.18"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="5 7"
              />
              <path
                d="M 80 100 C 56 88, 26 64, 30 26"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="5 7"
              />
              <path
                d="M 18 36 L 30 18 L 40 38"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="4 4"
                fill="none"
              />
            </svg>

            <span className="badge-float relative z-10 inline-flex min-w-[7.75rem] items-center gap-1.5 rounded-full bg-[#e8e6e1] px-3 py-1.5 shadow-[0_8px_22px_rgba(0,0,0,0.28)]">
              <span className="badge-spark text-[9px] leading-none text-[#c4a35a]" aria-hidden>
                ✦
              </span>
              <span className="flex flex-col items-start text-left leading-[1.1]">
                <span className="text-[10px] font-medium text-[#8a8680]">{HERO.bubbleLead}</span>
                <span className="text-[11px] font-bold text-[#1a1a1a]">{HERO.bubbleStrong}</span>
              </span>
            </span>
          </div>
        </div>

        <div data-hero className="mt-3 flex justify-center sm:hidden">
          <span className="inline-flex min-w-[7.75rem] items-center gap-1.5 rounded-full bg-[#e8e6e1] px-3 py-1.5 shadow-[0_8px_22px_rgba(0,0,0,0.28)]">
            <span className="text-[9px] leading-none text-[#c4a35a]" aria-hidden>
              ✦
            </span>
            <span className="flex flex-col items-start text-left leading-[1.1]">
              <span className="text-[10px] font-medium text-[#8a8680]">{HERO.bubbleLead}</span>
              <span className="text-[11px] font-bold text-[#1a1a1a]">{HERO.bubbleStrong}</span>
            </span>
          </span>
        </div>

        <div data-hero className="relative mx-auto mt-5 w-full max-w-full px-1 sm:mt-6 sm:w-fit sm:px-0">
          <span
            className="role-banner mx-auto flex w-fit max-w-full items-center gap-1.5 overflow-hidden rounded-lg bg-gradient-to-r from-[#ff7a18] via-[#ff8f3a] to-[#ffb347] px-3 py-2 text-[11px] font-semibold uppercase tracking-normal text-[#fff8f0] shadow-[0_8px_28px_rgba(255,122,24,0.38)] sm:gap-2.5 sm:px-5 sm:py-2.5 sm:text-base md:text-lg"
            aria-label={TYPE_TEXT}
          >
            <span className="select-none font-mono text-[1.05em] font-bold leading-none" aria-hidden>
              {'>'}
            </span>
            <span className="relative inline-grid font-mono tracking-wide">
              <span
                className="invisible col-start-1 row-start-1 inline-flex items-end whitespace-pre"
                aria-hidden
              >
                {TYPE_TEXT}
                <span className="ml-[0.08em] inline-block h-[0.14em] w-[0.55em] shrink-0" />
              </span>
              <span className="col-start-1 row-start-1 inline-flex items-end whitespace-pre">
                <span>{typed}</span>
                <span
                  className={`term-cursor mb-[0.08em] ml-[0.08em] inline-block h-[0.14em] w-[0.55em] shrink-0 rounded-[1px] bg-[#fff8f0] ${
                    typingDone ? 'term-cursor-blink' : 'opacity-95'
                  }`}
                  aria-hidden
                />
              </span>
            </span>
          </span>
        </div>

        <p data-hero className="mx-auto mt-6 max-w-2xl px-1 text-[13px] font-normal leading-relaxed text-muted sm:mt-8 sm:text-sm md:text-base">
          {HERO.body}
        </p>
      </div>

      {/* Portnexa-style intro card with overlapping avatar */}
      <div data-hero className="relative mx-auto mt-28 max-w-5xl sm:mt-36 md:mt-44">
        {/* Avatar + identity — centered, overlaps card */}
        <div className="absolute left-1/2 top-0 z-20 flex w-fit -translate-x-1/2 -translate-y-[48%] flex-col items-center">
          <svg
            className="pointer-events-none absolute -left-28 -top-8 hidden h-36 w-32 text-white/75 md:block"
            viewBox="0 0 100 120"
            fill="none"
            aria-hidden
            style={{ filter: 'drop-shadow(1px 1px 0 rgba(0,0,0,0.3))' }}
          >
            <path
              d="M 82 102 C 58 90, 28 66, 32 28"
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="5 7"
            />
            <path
              d="M 80 100 C 56 88, 26 64, 30 26"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="5 7"
            />
            <path
              d="M 18 36 L 30 18 L 40 38"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="4 4"
              fill="none"
            />
          </svg>

          <div className="relative aspect-square w-40 sm:w-52 md:w-60 lg:w-72">
            <div
              className="pointer-events-none absolute -inset-3 rounded-full opacity-70 blur-xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,122,24,0.45) 0%, rgba(255,179,71,0.18) 42%, transparent 70%)',
              }}
              aria-hidden
            />
            <div
              className="avatar-ring absolute inset-0 rounded-full"
              style={{
                background:
                  'conic-gradient(from 0deg, #ff7a18, #ffb347 18%, #fff3e0 32%, rgba(255,255,255,0.35) 48%, #c8e05a 62%, #ff9b4a 78%, #ff7a18 100%)',
              }}
              aria-hidden
            />
            <div className="absolute inset-[3px] rounded-full bg-ink p-[4px]">
              <div className="relative h-full w-full overflow-hidden rounded-full border border-white/20 bg-panel shadow-[0_22px_60px_rgba(0,0,0,0.5),inset_0_0_0_1px_rgba(255,255,255,0.06)]">
                <img
                  src="/avatar.jpg"
                  alt={HERO.identity}
                  className="h-full w-full object-cover object-center"
                  draggable={false}
                />
              </div>
            </div>

            <span className="hello-bubble absolute right-0 top-1 z-10 sm:-right-2 sm:top-2">
              <span className="hello-bubble-inner relative inline-flex items-center gap-1.5 rounded-2xl bg-[#f7f5f1] px-2.5 py-1.5 text-[10px] font-medium leading-none tracking-[-0.01em] text-[#1c1c1c] shadow-[0_1px_0_rgba(255,255,255,0.7)_inset,0_8px_18px_rgba(0,0,0,0.2),0_2px_4px_rgba(0,0,0,0.1)] sm:px-3 sm:py-1.5 sm:text-[11px]">
                <Sparkles
                  className="hello-spark shrink-0 text-accent"
                  size={12}
                  strokeWidth={2.2}
                  aria-hidden
                />
                <span>{HERO.hello}</span>
                <svg
                  className="absolute -bottom-[6px] left-5 h-[7px] w-3 text-[#f7f5f1] drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)]"
                  viewBox="0 0 14 8"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M1 0h12L7.2 7.2a1.2 1.2 0 0 1-2 0L1 0Z" />
                </svg>
              </span>
            </span>
          </div>

          <div className="mt-3 flex flex-col items-center gap-1 sm:mt-4">
            <span className="display text-[11px] font-extrabold uppercase tracking-[0.12em] text-accent sm:text-sm sm:tracking-[0.2em]">
              {HERO.identity}
            </span>
            <span className="text-[11px] tracking-wide text-muted sm:text-xs">
              The human behind the code
            </span>
          </div>
        </div>

        <div className="panel relative overflow-hidden px-4 pb-5 pt-28 sm:px-8 sm:pb-8 sm:pt-40 md:px-10 md:pt-44">
          {/* Corner copy — desktop only (absolute) */}
          <div className="pointer-events-none absolute inset-x-5 top-5 z-10 hidden sm:inset-x-8 md:inset-x-10 md:top-7 md:block">
            <div className="flex items-start justify-between gap-6 sm:gap-10">
              <div className="pointer-events-auto flex w-[11.5rem] flex-col gap-2 sm:w-[13.5rem] md:w-[15rem]">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-lime sm:text-xs">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime shadow-[0_0_8px_rgba(180,211,51,0.8)]" />
                  {WHAT_I_DO.label}
                </p>
                <h2 className="display text-[13px] leading-[1.25] sm:text-sm md:text-[15px]">
                  {WHAT_I_DO.title}
                  <br />
                  {WHAT_I_DO.titleLine2}
                </h2>
                <p className="text-[11px] leading-relaxed text-muted sm:text-xs md:text-[13px]">
                  {WHAT_I_DO.body}
                </p>
              </div>

              <div className="pointer-events-auto flex w-[11.5rem] flex-col items-end gap-2 text-right sm:w-[13.5rem] md:w-[15rem]">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-lime sm:text-xs">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime shadow-[0_0_8px_rgba(180,211,51,0.8)]" />
                  {WHAT_I_DO.status}
                </p>
                <p className="display text-[13px] leading-[1.25] sm:text-sm md:text-[15px]">
                  {WHAT_I_DO.statusRole}
                </p>
                <p className="text-[11px] leading-relaxed text-muted sm:text-xs md:text-[13px]">
                  {WHAT_I_DO.statusBody}
                </p>
              </div>
            </div>
          </div>

          {/* Tech marquee */}
          <div className="tech-marquee relative mx-auto mt-1 max-w-2xl overflow-hidden mask-[linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] sm:mt-5">
            <div className="tech-track flex w-max items-center gap-2 pr-2 sm:gap-2.5 sm:pr-2.5">
              {TECH_LOOP.map((item, i) => {
                const { Icon, color } = TECH_ICONS[item]
                return (
                  <span
                    key={`${item}-${i}`}
                    title={item}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition duration-300 hover:border-white/20 hover:bg-white/[0.09] sm:h-12 sm:w-12 sm:rounded-2xl"
                  >
                    <Icon size={18} style={{ color }} aria-hidden className="opacity-95 sm:hidden" />
                    <Icon size={22} style={{ color }} aria-hidden className="hidden opacity-95 sm:block" />
                    <span className="sr-only">{item}</span>
                  </span>
                )
              })}
            </div>
          </div>

          {/* Mobile stacked copy */}
          <div className="mt-6 grid gap-5 md:hidden">
            <div className="flex flex-col gap-1.5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-lime">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime shadow-[0_0_8px_rgba(180,211,51,0.8)]" />
                {WHAT_I_DO.label}
              </p>
              <h2 className="display text-sm leading-[1.3]">
                {WHAT_I_DO.title} {WHAT_I_DO.titleLine2}
              </h2>
              <p className="text-[12px] leading-relaxed text-muted">{WHAT_I_DO.body}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-lime">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime shadow-[0_0_8px_rgba(180,211,51,0.8)]" />
                {WHAT_I_DO.status}
              </p>
              <p className="display text-sm leading-[1.3]">{WHAT_I_DO.statusRole}</p>
              <p className="text-[12px] leading-relaxed text-muted">{WHAT_I_DO.statusBody}</p>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 sm:mt-8 sm:gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/8 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:border-accent hover:bg-accent/15 hover:text-accent sm:px-3.5 sm:text-xs"
            >
              {WHAT_I_DO.cta}
              <ArrowUpRight size={13} strokeWidth={2.4} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/8 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:border-accent hover:bg-accent/15 hover:text-accent sm:px-3.5 sm:text-xs"
            >
              {WHAT_I_DO.talk}
              <ArrowUpRight size={13} strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes wave {
          0%, 60%, 100% { transform: rotate(0deg); }
          20% { transform: rotate(14deg); }
          40% { transform: rotate(-8deg); }
        }
        @keyframes badge-float {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-5px) rotate(1deg); }
        }
        @keyframes badge-spark {
          0%, 100% { opacity: 0.7; transform: scale(1) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.15) rotate(18deg); }
        }
        @keyframes spark-twinkle {
          0%, 100% { opacity: 0.75; transform: scale(1) rotate(0deg); filter: drop-shadow(0 0 0 transparent); }
          40% { opacity: 1; transform: scale(1.18) rotate(12deg); filter: drop-shadow(0 0 8px rgba(255, 183, 77, 0.65)); }
          70% { opacity: 0.85; transform: scale(0.92) rotate(-8deg); }
        }
        @keyframes spark-pop {
          0%, 100% { opacity: 0.35; transform: scale(0.7) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.25) rotate(25deg); }
        }
        @keyframes spark-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes tech-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes hello-pop {
          0% { opacity: 0; transform: translateY(10px) scale(0.72); }
          65% { opacity: 1; transform: translateY(-2px) scale(1.06); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes hello-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes hello-spark {
          0%, 100% { opacity: 0.9; transform: scale(1) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.12) rotate(12deg); }
        }
        @keyframes avatar-spin {
          to { transform: rotate(360deg); }
        }
        .avatar-ring {
          animation: avatar-spin 10s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .avatar-ring { animation: none; }
        }
        .tech-track {
          animation: tech-marquee 22s linear infinite;
        }
        .tech-marquee:hover .tech-track {
          animation-play-state: paused;
        }
        .hello-bubble {
          animation: hello-pop 0.7s cubic-bezier(0.22, 1.2, 0.36, 1) both,
                     hello-float 3.2s ease-in-out 0.7s infinite;
          transform-origin: left bottom;
          filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.18));
        }
        .hello-spark {
          animation: hello-spark 2s ease-in-out infinite;
          transform-origin: center;
        }
        .role-banner {
          font-family: var(--font-mono), ui-monospace, monospace;
          letter-spacing: 0.02em;
        }
        @keyframes term-blink {
          0%, 45% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .term-cursor-blink {
          animation: term-blink 1s steps(1, end) infinite;
        }
        .badge-float {
          animation: badge-float 2.8s ease-in-out infinite;
          transform-origin: center;
        }
        .badge-spark {
          display: inline-block;
          animation: badge-spark 1.8s ease-in-out infinite;
        }
        .headline-spark {
          animation: spark-float 2.8s ease-in-out infinite;
        }
        .spark-a {
          animation: spark-twinkle 2.2s ease-in-out infinite;
          transform-origin: center;
        }
        .spark-b {
          animation: spark-pop 1.6s ease-in-out 0.35s infinite;
          color: #f0c14a;
        }
        .spark-c {
          animation: spark-pop 1.9s ease-in-out 0.8s infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .badge-float, .badge-spark, .tech-track, .hello-bubble, .hello-spark,
          .headline-spark, .spark-a, .spark-b, .spark-c, .term-cursor-blink { animation: none; }
          .term-cursor-blink { opacity: 1; }
        }
      `}</style>
    </section>
  )
}
