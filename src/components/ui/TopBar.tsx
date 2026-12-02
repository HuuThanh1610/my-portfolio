import { Menu } from 'lucide-react'
import type { MouseEvent } from 'react'
import { SITE } from '@/constants'
import { scrollToSectionCenter } from '@/lib/scroll'

export default function TopBar() {
  const onContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    scrollToSectionCenter('contact')
  }

  return (
    <header className="relative z-40 mb-8 flex items-center justify-center">
      <p className="eyebrow flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-lime shadow-[0_0_10px_rgba(61,220,132,0.8)]" />
        {SITE.available}
      </p>

      <a
        href="#contact"
        onClick={onContactClick}
        className="absolute right-0 rounded-xl border border-white/10 bg-white/5 p-2.5 text-muted transition hover:text-white"
        aria-label="Open contact"
      >
        <Menu size={18} />
      </a>
    </header>
  )
}
