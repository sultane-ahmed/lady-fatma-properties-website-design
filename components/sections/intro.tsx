import Image from 'next/image'
import { ArrowLink, Reveal, SectionHeading } from '@/components/site/primitives'
import { values } from '@/lib/site'

export function Intro({ showCta = true }: { showCta?: boolean }) {
  return (
    <section id="who-we-are" className="scroll-mt-20 bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="flex flex-col gap-8 lg:col-span-6">
          <SectionHeading eyebrow="Who We Are" title="Built on Trust. Driven by Purpose." />
          <Reveal delay={0.1}>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              LADY FATMA PROPERTIES is committed to delivering professional construction solutions and impactful
              community development initiatives. From reliable water infrastructure to humanitarian support, we combine
              professionalism, transparency, and quality to create meaningful change.
            </p>
          </Reveal>

          <dl className="grid grid-cols-1 border-t border-border sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal
                key={v.title}
                delay={0.1 + i * 0.08}
                className="flex flex-col gap-2 border-b border-border py-6 sm:odd:pr-6 sm:even:border-l sm:even:pl-6"
              >
                <dt className="flex items-center gap-3 font-heading text-lg font-bold text-navy">
                  <span className="size-2 bg-gold" aria-hidden="true" />
                  {v.title}
                </dt>
                <dd className="leading-relaxed text-muted-foreground">{v.text}</dd>
              </Reveal>
            ))}
          </dl>

          {showCta && (
            <Reveal>
              <ArrowLink href="/about" variant="navy">
                Discover Our Company
              </ArrowLink>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.15} className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/well-352-rig.jpg"
              alt="Lady Fatma Properties technician servicing a borehole drilling rig beside a building under construction"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 left-0 hidden w-2/3 bg-navy p-7 text-navy-foreground md:block lg:-left-10">
            <p className="font-heading text-xl font-bold leading-snug">
              General contracting, construction management, design-build, and preconstruction planning.
            </p>
            <p className="mt-3 text-sm text-navy-foreground/70">For projects of all sizes.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
