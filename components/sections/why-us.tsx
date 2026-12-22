import { BadgeCheck, ClipboardCheck, Eye, HeartHandshake, Hammer, ShieldCheck } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/site/primitives'

const reasons = [
  { icon: Hammer, title: 'Professional Workmanship', text: 'Skilled crews and proven construction methods on every site.' },
  { icon: ShieldCheck, title: 'Honest & Reliable Services', text: 'We say what we will do — and do what we say.' },
  { icon: Eye, title: 'Transparent Project Delivery', text: 'Clear reporting so clients and donors see their impact.' },
  { icon: BadgeCheck, title: 'Quality Construction Standards', text: 'Careful materials selection and attention to detail.' },
  { icon: HeartHandshake, title: 'Community-Centered Approach', text: 'Projects shaped around the real needs of each community.' },
  { icon: ClipboardCheck, title: 'Accountable Operations', text: 'Contributions delivered to their intended beneficiaries.' },
]

export function WhyUs() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Why Choose Us" title="Why Organizations Trust Us." className="mb-14 max-w-3xl" />
        <ul className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="bg-background">
              <Reveal delay={(i % 3) * 0.08} className="group flex h-full flex-col gap-5 p-8 transition-colors hover:bg-card">
                <span className="flex size-12 items-center justify-center bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-xl font-bold text-navy">{title}</h3>
                <p className="leading-relaxed text-muted-foreground">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
