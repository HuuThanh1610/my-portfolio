import { HERO, SITE } from '@/constants'

export default function Footer() {
  return (
    <footer className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/6 pt-8 text-sm text-muted sm:flex-row">
      <p>
        © {new Date().getFullYear()} {HERO.identity}. Built with care.
      </p>
      <p className="text-xs uppercase tracking-[0.18em]">{SITE.tagline}</p>
    </footer>
  )
}
