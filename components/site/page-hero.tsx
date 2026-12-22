import Image from 'next/image'
import { Eyebrow } from './primitives'

export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string
  title: string
  description: string
  image: string
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pb-20 pt-40 md:pb-28 md:pt-48">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/40" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 lg:px-8">
        <Eyebrow tone="light">{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-balance font-heading text-5xl font-extrabold leading-[1.02] text-navy-foreground md:text-7xl">
          {title}
        </h1>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-navy-foreground/75">{description}</p>
      </div>
    </section>
  )
}
