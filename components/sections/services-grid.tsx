import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/site/primitives'
import { services } from '@/lib/site'

export function ServicesGrid() {
  return (
    <section className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="What We Do" title="Solutions That Build Communities." className="max-w-3xl" />
          <Reveal>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8 hover:text-forest"
            >
              View all services
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <ul className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <li key={s.slug} className="bg-card">
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <Link
                    href={`/services#${s.slug}`}
                    className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-navy/20 transition-colors group-hover:bg-navy/0" />
                      <span className="absolute left-0 top-0 bg-navy px-4 py-3 font-heading text-sm font-bold text-gold">
                        {s.number}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col gap-4 p-7">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-heading text-xl font-bold leading-tight text-navy">{s.title}</h3>
                        <Icon className="size-6 shrink-0 text-forest" aria-hidden="true" />
                      </div>
                      <p className="leading-relaxed text-muted-foreground">{s.description}</p>
                      <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-4 text-sm text-foreground">
                        {s.items.slice(0, 4).map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="h-px w-3 bg-gold" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
