import Image from 'next/image'
import { Phone } from 'lucide-react'
import { ArrowLink, Eyebrow, Reveal } from '@/components/site/primitives'
import { company } from '@/lib/site'

export function CtaBand({
  eyebrow = 'Start a Project',
  title,
  text,
  image,
}: {
  eyebrow?: string
  title: string
  text: string
  image: string
}) {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative isolate overflow-hidden bg-navy px-6 py-16 md:px-14 md:py-20">
          <Image src={image} alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="-z-10 object-cover opacity-30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/50" aria-hidden="true" />
          <Reveal className="flex max-w-3xl flex-col gap-6">
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
            <h2 className="text-balance font-heading text-4xl font-bold leading-[1.05] text-navy-foreground md:text-6xl">
              {title}
            </h2>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-navy-foreground/75">{text}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <ArrowLink href="/contact#quote">Request a Quote</ArrowLink>
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-3 border border-navy-foreground/40 px-6 py-4 text-sm font-semibold text-navy-foreground transition-colors hover:border-gold hover:text-gold"
              >
                <Phone className="size-4" aria-hidden="true" />
                {company.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
