import { Droplets, HandHeart, Handshake } from 'lucide-react'
import { ArrowLink, Reveal, SectionHeading } from '@/components/site/primitives'

const ways = [
  {
    icon: Droplets,
    title: 'Fund a Water Well',
    text: 'Sponsor a hand-dug well or machine-drilled borehole for a community that needs safe water close to home.',
  },
  {
    icon: HandHeart,
    title: 'Ramadan, Iftar & Qurbani',
    text: 'Support food packages, Iftar meals, Sadaqah distributions, or a Qurbani sacrifice on your behalf.',
  },
  {
    icon: Handshake,
    title: 'Partner on a Project',
    text: 'Organisations and donors can work with us on mosques, madrasas, and community facilities.',
  },
]

export function GetInvolved() {
  return (
    <section className="bg-forest py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Get Involved" title="Your Contribution, Delivered With Care." tone="light" className="mb-14 max-w-3xl" />
        <ul className="grid gap-px bg-navy-foreground/15 md:grid-cols-3">
          {ways.map((way, i) => {
            const Icon = way.icon
            return (
              <li key={way.title} className="bg-forest">
                <Reveal delay={i * 0.1} className="flex h-full flex-col gap-5 p-8 lg:p-10">
                  <Icon className="size-8 text-gold" aria-hidden="true" />
                  <h3 className="font-heading text-2xl font-bold text-navy-foreground">{way.title}</h3>
                  <p className="leading-relaxed text-navy-foreground/75">{way.text}</p>
                </Reveal>
              </li>
            )
          })}
        </ul>
        <Reveal delay={0.2} className="mt-12">
          <ArrowLink href="/contact#quote">Talk to Our Team</ArrowLink>
        </Reveal>
      </div>
    </section>
  )
}
