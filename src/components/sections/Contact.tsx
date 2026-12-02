import { Mail } from 'lucide-react'
import { CONTACT } from '@/constants'

export default function Contact() {
  return (
    <section id="contact" className="section-pad">
      <div className="overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-br from-panel via-ink-soft to-panel-soft p-8 md:p-12">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-neon-purple">
          Get in touch
        </p>
        <h2 className="font-display text-4xl font-bold md:text-5xl">{CONTACT.heading}</h2>
        <p className="mt-4 max-w-xl text-muted">{CONTACT.body}</p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-neon-purple px-5 py-3 text-sm font-semibold text-white transition hover:bg-neon-violet"
          >
            <Mail size={16} />
            {CONTACT.email}
          </a>
          {CONTACT.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-4 py-3 text-sm font-medium text-white transition hover:border-neon-cyan/50 hover:text-neon-cyan"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
