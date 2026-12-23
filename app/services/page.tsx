import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/site/page-hero'
import { ArrowLink, Reveal } from '@/components/site/primitives'
import { ContactSection } from '@/components/sections/contact-section'
import { services } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Water well construction, mosque and madrasa projects, food distribution, Qurbani, humanitarian support, and construction & engineering services in Kenya.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Solutions That Build Communities."
        description="Six areas of work, one commitment: professional delivery that creates lasting, positive change."
        image="/images/well-352-site.jpg"
      />

      <div className="bg-background">
        {services.map((s, i) => {
          const Icon = s.icon
          return (
            <section
              key={s.slug}
              id={s.slug}
              aria-labelledby={`${s.slug}-title`}
              className={cn('scroll-mt-20 py-20 lg:py-28', i % 2 === 1 && 'bg-card')}
            >
              <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
                <Reveal className={cn('relative', i % 2 === 1 && 'lg:order-2')}>
                  {s.innerImages && s.innerImages.length > 2 ? (
                    <div className="grid grid-cols-2 gap-3">
                      {s.innerImages.map((img, idx) => (
                        <div key={img} className="relative aspect-[4/3] overflow-hidden bg-navy">
                          <Image
                            src={img}
                            alt={`${s.title} — photo ${idx + 1}`}
                            fill
                            sizes="(min-width: 1024px) 25vw, 50vw"
                            className="object-cover object-top"
                          />
                          {idx === 0 && (
                            <span className="absolute left-0 top-0 bg-navy px-4 py-3 font-heading text-base font-bold text-gold">
                              {s.number}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : s.innerImages && s.innerImages.length === 2 ? (
                    <div className="flex flex-col gap-4">
                      <div className="relative aspect-[3/2] overflow-hidden bg-navy">
                        <Image
                          src={s.innerImages[0]}
                          alt={`${s.title} — featured photo`}
                          fill
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className="object-cover object-top"
                        />
                        <span className="absolute left-0 top-0 bg-navy px-5 py-4 font-heading text-lg font-bold text-gold">
                          {s.number}
                        </span>
                      </div>
                      <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                        <Image
                          src={s.innerImages[1]}
                          alt={`${s.title} — community photo`}
                          fill
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={s.image}
                        alt={s.title}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover object-top"
                      />
                      <span className="absolute left-0 top-0 bg-navy px-5 py-4 font-heading text-lg font-bold text-gold">
                        {s.number}
                      </span>
                    </div>
                  )}
                </Reveal>
                <Reveal delay={0.1} className="flex flex-col gap-6">
                  <Icon className="size-8 text-forest" aria-hidden="true" />
                  <h2
                    id={`${s.slug}-title`}
                    className="text-balance font-heading text-4xl font-bold leading-tight text-navy md:text-5xl"
                  >
                    {s.title}
                  </h2>
                  <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{s.details}</p>
                  <ul className="grid gap-px border border-border bg-border sm:grid-cols-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 bg-background px-4 py-4 font-medium text-navy">
                        <span className="size-1.5 shrink-0 bg-gold" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <ArrowLink href="/contact#quote" variant="navy" className="w-fit">
                    Discuss This Service
                  </ArrowLink>
                </Reveal>
              </div>
            </section>
          )
        })}
      </div>

      <ContactSection />
    </>
  )
}
