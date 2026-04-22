import Button from '@/components/Button'
import Card from '@/components/Card'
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
        <Card data-reveal>
          <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-muted-foreground">
                Name
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-border bg-panel px-4 py-3 text-foreground outline-none transition focus:border-accent/50"
                />
              </label>
              <label className="space-y-2 text-sm text-muted-foreground">
                Email
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-border bg-panel px-4 py-3 text-foreground outline-none transition focus:border-accent/50"
                />
              </label>
            </div>

            <label className="block space-y-2 text-sm text-muted-foreground">
              Message
              <textarea
                name="message"
                rows={5}
                placeholder="Tell me about your project or idea."
                className="w-full rounded-xl border border-border bg-panel px-4 py-3 text-foreground outline-none transition focus:border-accent/50"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Typically reply within 24 to 48 hours
              </p>
              <Button type="submit">Send message</Button>
            </div>
          </form>
        </Card>

        <div className="grid gap-3">
          {contactLinks.map((link) => {
            const Icon = link.icon

            return (
              <Card
                key={link.label}
                data-reveal
                className="p-0"
              >
                <a
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex items-center justify-between px-4 py-4 text-sm text-muted-foreground transition hover:text-foreground"
                >
                  <span className="inline-flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-panel text-foreground">
                      <Icon size={16} />
                    </span>
                    {link.label}
                  </span>
                  <span className="text-xs uppercase tracking-[0.24em] text-accent">
                    Connect
                  </span>
                </a>
              </Card>
            )
          })}
        </div>
      </div>
    </SectionShell>
  )
}
