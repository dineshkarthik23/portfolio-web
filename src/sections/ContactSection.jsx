import SectionShell from '@/components/SectionShell'
import { contactLinks } from '@/utils/siteConfig'

export default function ContactSection() {
  return (
    <SectionShell
      id="contact"
      eyebrow="Contact"
      title="A simple contact block that can expand into a richer CTA later."
      description="For now this keeps the page complete and navigable, while leaving room for a form, booking flow, or custom interaction later."
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.8fr)]">
        <div className="rounded-[1.5rem] border border-border/70 bg-background/80 p-5">
          <p className="max-w-xl text-base leading-8 text-muted-foreground">
            Replace this placeholder with your preferred outreach message,
            response window, and collaboration focus. The section is already
            aligned for direct navigation from the hero and navbar.
          </p>
        </div>

        <div className="grid gap-3">
          {contactLinks.map((link) => {
            const Icon = link.icon

            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="flex items-center justify-between rounded-[1.25rem] border border-border/70 bg-background/80 px-4 py-4 text-sm text-muted-foreground transition hover:border-accent/30 hover:text-foreground"
              >
                <span className="inline-flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-panel text-foreground">
                    <Icon size={16} />
                  </span>
                  {link.label}
                </span>
                <span className="text-xs uppercase tracking-[0.24em] text-accent">
                  Placeholder
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </SectionShell>
  )
}
