import Image from 'next/image'
import { Reveal, SectionHeading } from '@/components/site/primitives'

const stages = [
  {
    title: 'Site Survey',
    text: 'We assess the location and groundwater potential before any equipment arrives on site.',
    image: '/images/site-survey.png',
    alt: 'Technician surveying dry ground for groundwater potential',
  },
  {
    title: 'Machine Drilling',
    text: 'Our rig crews drill down to reliable groundwater with careful, controlled methods.',
    image: '/images/rig-detail.png',
    alt: 'Close view of borehole drilling rig equipment at work',
  },
  {
    title: 'Pump & Power',
    text: 'The borehole is cased and fitted with a pump powered by solar or mains electricity.',
    image: '/images/solar-pump.png',
    alt: 'Solar panels powering a borehole pump and raised water tank',
  },
  {
    title: 'First Water',
    text: 'The system is tested, handed over, and the community begins drawing clean water.',
    image: '/images/water-flowing.png',
    alt: 'Clean water flowing from a newly completed borehole',
  },
]

export function BoreholeProcess() {
  return (
    <section className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-16 grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading eyebrow="How a Borehole Comes to Life" title="From Dry Ground to Flowing Water." className="lg:col-span-7" />
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Every water project follows the same disciplined sequence, so communities receive a system that works on
              day one and keeps working for years.
            </p>
          </Reveal>
        </div>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage, i) => (
            <li key={stage.title}>
              <Reveal delay={i * 0.1} className="group flex h-full flex-col">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-0 top-0 bg-gold px-4 py-3 font-heading text-sm font-bold text-navy">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-col gap-3 border-b-2 border-gold py-6">
                  <h3 className="font-heading text-2xl font-bold text-navy">{stage.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{stage.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
