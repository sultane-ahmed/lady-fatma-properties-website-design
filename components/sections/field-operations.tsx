import Image from 'next/image'
import { Reveal, SectionHeading } from '@/components/site/primitives'

const steps = [
  { title: 'Site Assessment', text: 'Ground and community needs are surveyed with local leaders before work begins.' },
  { title: 'Drilling & Construction', text: 'Machine rigs and skilled crews carry out drilling and building works.' },
  { title: 'Installation', text: 'Pumps, tanks, and solar or electric power systems are fitted and tested.' },
  { title: 'Handover & Support', text: 'Communities receive a working system and ongoing support.' },
]

export function FieldOperations() {
  return (
    <section className="overflow-hidden bg-card py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Field Operations" title="Advanced Drilling Operations.">
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Our teams use modern drilling equipment, experienced technical personnel, and professional project
              management to successfully deliver borehole and construction projects.
            </p>
          </SectionHeading>

          <ol className="mt-12 flex flex-col">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="grid grid-cols-[3rem_1fr] gap-4 border-t border-border py-6">
                  <span className="font-heading text-sm font-bold text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-7">
          <Reveal className="relative col-span-2 aspect-[16/10] overflow-hidden">
            <Image
              src="/images/well-346-drilling.jpg"
              alt="Blue borehole drilling rig and crew operating on site in Kenya"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-square overflow-hidden">
            <Image
              src="/images/well-350-drilling.jpg"
              alt="Technician working inside borehole drilling rig frame on site"
              fill
              sizes="(min-width: 1024px) 29vw, 50vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.2} className="flex aspect-square flex-col justify-between bg-forest p-6 text-navy-foreground md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Power Options</p>
            <p className="font-heading text-2xl font-bold leading-tight md:text-3xl">
              Hand-dug, machine-drilled, solar &amp; electric systems.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
