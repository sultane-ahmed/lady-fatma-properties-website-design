import Image from 'next/image'
import { Reveal } from '@/components/site/primitives'
import { mission, vision } from '@/lib/site'

export function MissionVision() {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-24 text-navy-foreground lg:py-32">
      <Image src="/images/well-346-wiring.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
      <div className="absolute inset-0 -z-10 bg-navy/70" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-px bg-navy-foreground/15 px-5 md:grid-cols-2 lg:px-8">
        {[
          { label: 'Our Mission', text: mission },
          { label: 'Our Vision', text: vision },
        ].map((b, i) => (
          <Reveal key={b.label} delay={i * 0.12} className="flex flex-col gap-6 bg-navy/90 p-8 md:p-12">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              {b.label}
            </p>
            <p className="text-pretty font-heading text-2xl font-semibold leading-snug md:text-3xl">{b.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
