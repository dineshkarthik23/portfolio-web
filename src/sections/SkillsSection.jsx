import { motion } from 'framer-motion'

import Card from '@/components/Card'
import SectionShell from '@/components/SectionShell'
import { fadeInUp } from '@/utils/animations'
import { skillGroups } from '@/utils/siteConfig'

const MotionDiv = motion.div

export default function SkillsSection() {
  return (
    <SectionShell
      id="skills"
      eyebrow="Skills"
      title="Stack placeholders grouped around the tools you chose."
      description="This section is already organized for future refinement into skill clusters, service areas, or workflow highlights."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <Card
            key={group.title}
            data-reveal
          >
            <h3 className="text-lg font-semibold text-foreground">
              {group.title}
            </h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              {group.description}
            </p>

            <div className="mt-5 space-y-4">
              {group.items.map((item) => (
                <div key={item.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{item.name}</span>
                    <span className="text-muted-foreground">{item.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted">
                    <MotionDiv
                      variants={fadeInUp}
                      initial="initial"
                      whileInView="animate"
                      viewport={{ once: true, amount: 0.4 }}
                      className="h-2 rounded-full bg-gradient-to-r from-neon-cyan via-accent to-neon-pink"
                      style={{ width: `${item.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </SectionShell>
  )
}
