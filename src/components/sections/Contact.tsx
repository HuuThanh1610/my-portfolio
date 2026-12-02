import { useState } from 'react'
import { ArrowUpRight, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import { SiGithub } from 'react-icons/si'
import { CONTACT, GITHUB, LINKEDIN } from '@/constants'

const items = [
  {
    key: 'email',
    label: 'Email',
    href: `mailto:${CONTACT.email}`,
    value: CONTACT.email,
    copyValue: CONTACT.email,
    Icon: Mail,
  },
  {
    key: 'phone',
    label: 'Phone',
    href: CONTACT.phoneHref,
    value: CONTACT.phone,
    copyValue: CONTACT.phone,
    Icon: Phone,
  },
  {
    key: 'github',
    label: 'GitHub',
    href: GITHUB.url,
    value: `@${GITHUB.username}`,
    Icon: SiGithub,
    external: true,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: LINKEDIN.url,
    value: LINKEDIN.label,
    Icon: FaLinkedin,
    external: true,
  },
  {
    key: 'location',
    label: 'Location',
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.location)}`,
    value: CONTACT.location,
    Icon: MapPin,
    external: true,
  },
] as const

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null)

  const copyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      window.setTimeout(() => setCopied(null), 1600)
    } catch {
      setCopied(null)
    }
  }

  return (
    <section id="contact" className="section-y">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-5 flex flex-wrap justify-center gap-2">
          {CONTACT.badges.map((badge) => (
            <span key={badge} className="pill">
              {badge}
            </span>
          ))}
        </div>
        <h2 className="display text-[1.85rem] uppercase leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
          {CONTACT.headingLead}{' '}
          <span className="serif-italic normal-case">{CONTACT.headingAccent}</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm text-muted md:text-base">{CONTACT.body}</p>
      </div>

      <ul className="mx-auto mt-12 max-w-xl space-y-1">
        {items.map((item) => {
          const Icon = item.Icon
          const canCopy = 'copyValue' in item && Boolean(item.copyValue)

          return (
            <li key={item.key}>
              <div className="group flex items-center gap-4 rounded-2xl px-3 py-3.5 transition hover:bg-white/[0.04] sm:px-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-muted transition group-hover:border-white/20 group-hover:text-white">
                  <Icon size={18} aria-hidden />
                </span>

                <div className="min-w-0 flex-1 text-left">
                  <p className="eyebrow">{item.label}</p>
                  <a
                    href={item.href}
                    {...('external' in item && item.external
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                    className="mt-0.5 block truncate text-[15px] font-medium text-white transition hover:text-accent sm:text-base"
                  >
                    {item.value}
                  </a>
                </div>

                {canCopy ? (
                  <button
                    type="button"
                    onClick={() => copyText(item.copyValue!, item.key)}
                    aria-label={copied === item.key ? 'Copied' : `Copy ${item.label}`}
                    title={copied === item.key ? 'Copied' : `Copy ${item.label}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted transition hover:bg-white/5 hover:text-accent"
                  >
                    <Copy size={14} strokeWidth={2} />
                  </button>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${item.label}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted transition hover:bg-white/5 hover:text-white"
                  >
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
