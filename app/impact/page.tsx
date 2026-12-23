import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/site/page-hero'
import { Reveal, SectionHeading } from '@/components/site/primitives'
import { Stats } from '@/components/sections/stats'
import { Commitment } from '@/components/sections/commitment'
import { ContactSection } from '@/components/sections/contact-section'

export const metadata: Metadata = {
  title: 'Our Impact',
  description:
    'How Lady Fatma Properties creates sustainable change through clean water, places of worship, food programmes, and community support.',
}

const pillars = [
  {
    title: 'Clean Water Access',
    text: 'Boreholes and wells bring safe water closer to homes, schools, and places of worship.',
    image: '/images/water-pouring-joy.jpg',
  },
  {
    title: 'Faith & Learning',
    text: 'Mosques and madrasas give communities places to gather, pray, and educate the next generation.',
    image: '/images/shadirvan-children.jpg',
  },
  {
    title: 'Food Security',
    text: 'Feeding programmes, Ramadan distributions, and Qurbani reach families when they need it most.',
    image: '/images/qurbani-program.jpg',
  },
]

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Impact"
        title="Creating Sustainable Change."
        description="Every project is shaped with local leaders and delivered with honesty, so contributions reach their intended beneficiaries."
        image="/images/community-water-station.jpg"
      />
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Where Impact Happens" title="Three Pillars of Lasting Change." className="mb-14 max-w-3xl" />
          <ul className="grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.1} className="flex h-full flex-col bg-card">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={p.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
                  </div>
                  <div className="flex flex-col gap-3 p-7">
                    <h3 className="font-heading text-2xl font-bold text-navy">{p.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Stats />
      <Commitment />
      <ContactSection />
    </>
  )
}
