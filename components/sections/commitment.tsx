import Image from 'next/image'
import { Reveal, SectionHeading } from '@/components/site/primitives'

export function Commitment() {
  return (
    <section className="bg-card py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal className="relative aspect-[5/4] overflow-hidden">
          <Image
            src="/images/community-water-station.jpg"
            alt="Community members gathered at a completed Lady Fatma Properties water station in Malindi, Kenya"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: '50% 65%' }}
          />
        </Reveal>
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="Community Commitment" title="Creating Sustainable Change." />
          <Reveal delay={0.1}>
            <blockquote className="border-l-0 text-pretty text-xl leading-relaxed text-foreground md:text-2xl">
              <span className="font-heading text-6xl leading-none text-gold" aria-hidden="true">
                &ldquo;
              </span>
              <p className="-mt-4">
                We work closely with local leaders to identify genuine community needs and ensure every contribution
                reaches its intended beneficiaries with honesty and transparency.
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-forest">Lady Fatma Properties</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
