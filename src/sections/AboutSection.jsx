import SectionShell from '@/components/SectionShell'

const detailCards = [
  {
    title: 'Positioning',
    description:
      'A short introduction block can live here later with your story, values, and current focus.',
  },
  {
    title: 'Strengths',
    description:
      'Reserve this space for frontend craft, motion direction, product thinking, or creative development.',
  },
  {
    title: 'Availability',
    description:
      'This card can become a quick status module for freelance, full-time, or collaboration availability.',
  },
]

export default function AboutSection() {
  return (
    <SectionShell
      id="about"
      eyebrow="About"
      title="A flexible intro section with room for story-driven content."
      description="The about block is intentionally light right now so we can shape it around your voice, your process, and the kind of work you want to attract."
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)]">
        <div className="rounded-[1.5rem] border border-border/70 bg-background/75 p-5">
          <p className="text-base leading-8 text-muted-foreground">
            The current layout is meant to be a confident placeholder rather
            than final copy. It keeps the structure in place for biography,
            role positioning, and a short summary while preserving the overall
            visual rhythm of the page.
          </p>
        </div>

        <div className="grid gap-4">
          {detailCards.map((card) => (
            <div
              key={card.title}
              className="rounded-[1.5rem] border border-border/70 bg-background/75 p-5"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
