import Image from 'next/image'
import { Reveal } from '@/components/site/primitives'

export function QuoteBand({
  image,
  quote,
  attribution,
}: {
  image: string
  quote: string
  attribution: string
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-32 lg:py-44">
      <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-navy/75" aria-hidden="true" />
      <Reveal className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-5 text-center lg:px-8">
        <span className="font-heading text-7xl leading-none text-gold" aria-hidden="true">
          &ldquo;
        </span>
        <blockquote className="-mt-8 text-balance font-heading text-3xl font-bold leading-tight text-navy-foreground md:text-5xl">
          {quote}
        </blockquote>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">{attribution}</p>
      </Reveal>
    </section>
  )
}
