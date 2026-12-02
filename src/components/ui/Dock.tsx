import {
  Briefcase,
  Code2,
  Home,
  Mail,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { DOCK_LINKS } from '@/constants'
import { scrollToSectionCenter } from '@/lib/scroll'

const ICONS = {
  home: Home,
  code: Code2,
  user: UserRound,
  briefcase: Briefcase,
  sparkles: Sparkles,
  mail: Mail,
} as const

export default function Dock() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const sections = DOCK_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    )
    sections.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const onNavClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    setActive(id)
    scrollToSectionCenter(id)
  }

  return (
    <>
      {/* Desktop side dock */}
      <aside className="fixed left-4 top-1/2 z-50 hidden -translate-y-1/2 md:block">
        <nav
          aria-label="Primary"
          className="flex flex-col items-center gap-1 rounded-2xl border border-white/12 bg-black/30 p-2 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl"
        >
          {DOCK_LINKS.map((link) => {
            const Icon = ICONS[link.icon]
            const isActive = active === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-label={link.label}
                title={link.label}
                onClick={(e) => onNavClick(e, link.id)}
                className={`dock-btn ${isActive ? 'dock-btn-active' : ''}`}
              >
                <Icon size={18} strokeWidth={1.75} />
              </a>
            )
          })}
        </nav>
      </aside>

      {/* Mobile bottom dock */}
      <nav
        aria-label="Primary mobile"
        className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 flex items-center justify-between gap-1 rounded-2xl border border-white/12 bg-black/55 px-1.5 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl md:hidden"
      >
        {DOCK_LINKS.map((link) => {
          const Icon = ICONS[link.icon]
          const isActive = active === link.id
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-label={link.label}
              title={link.label}
              onClick={(e) => onNavClick(e, link.id)}
              className={`flex h-10 w-10 flex-1 items-center justify-center rounded-xl transition ${
                isActive
                  ? 'bg-accent/20 text-accent shadow-[0_0_20px_rgba(255,122,24,0.3)]'
                  : 'text-muted hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon size={17} strokeWidth={1.75} />
            </a>
          )
        })}
      </nav>
    </>
  )
}
