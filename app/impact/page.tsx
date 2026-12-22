import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/site/page-hero'
import { Reveal, SectionHeading } from '@/components/site/primitives'
import { Stats } from '@/components/sections/stats'
import { QuoteBand } from '@/components/sections/quote-band'
import { ImageSplit } from '@/components/sections/image-split'
import { GetInvolved } from '@/components/sections/get-involved'
import { CtaBand } from '@/components/sections/cta-band'

export const metadata: Metadata = {
  title: 'Our Impact',
  description:
    'How Lady Fatma Properties creates sustainable change through clean water, places of worship, food programmes, and community support.',
}

const pillars = [
  {
    title: 'Clean Water Access',
    text: 'Boreholes and wells bring safe water closer to homes, schools, and places of worship.',
    image: '/images/children-water.png',
  },
  {
    title: 'Faith & Learning',
    text: 'Mosques and madrasas give communities places to gather, pray, and educate the next generation.',
    image: '/images/madrasa.png',
  },
  {
    title: 'Food Security',
    text: 'Feeding programmes, Ramadan distributions, and Iftar meals reach families when they need it most.',
    image: '/images/food-distribution.png',
  },
  {
    title: 'Qurbani & Care',
    text: 'Eid al-Adha sacrifices and support for orphans and vulnerable families in disadvantaged areas.',
    image: '/images/qurbani.png',
  },
]

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Impact"
        title="Creating"
        highlight="Sustainable Change."
        description="Every project is shaped with local leaders and delivered with honesty, so contributions reach their intended beneficiaries."
        image="/images/children-water.png"
        imageAlt="Children using a new community water tap point"
      />

      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Where Impact Happens" title="Four Pillars of Lasting Change." className="mb-14 max-w-3xl" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.1} className="group flex h-full flex-col bg-card">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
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

      <QuoteBand
        image="/images/iftar.png"
        quote="Serving humanity, building hope, and creating lasting impact."
        attribution="Our Promise"
      />
      <Stats />
      <ImageSplit
        eyebrow="Transparency"
        title="Every Contribution Reaches Its Purpose."
        image="/images/community.png"
        imageAlt="Field worker meeting with families in a coastal Kenyan village"
        secondaryImage="/images/iftar.png"
        secondaryAlt="Families sharing a community Iftar meal"
      >
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          We work closely with local leaders to identify genuine community needs before any project begins. That
          way, wells are drilled where water is most needed and food reaches the families who need it most.
        </p>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          Donors and partners are kept informed as their projects move forward, with honesty and transparency at
          every stage.
        </p>
      </ImageSplit>
      <GetInvolved />
      <CtaBand
        eyebrow="Make an Impact"
        title="Help Us Reach the Next Community."
        text="Contact our team to sponsor a well, a food programme, or a Qurbani on behalf of yourself or a loved one."
        image="/images/water-well.png"
      />
    </>
  )
}
