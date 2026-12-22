import { Languages, UserRound } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/site/primitives'
import { company } from '@/lib/site'

export function Management() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:px-8">
        <SectionHeading eyebrow="Management" title="Professional Leadership." className="lg:col-span-5">
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Our management team leads with professionalism and a commitment to excellence in every project.
          </p>
        </SectionHeading>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="grid border border-border bg-card md:grid-cols-[220px_1fr]">
            <div className="flex aspect-square items-center justify-center bg-navy md:aspect-auto">
              <UserRound className="size-20 text-gold/70" aria-hidden="true" />
              <span className="sr-only">Portrait coming soon</span>
            </div>
            <div className="flex flex-col gap-6 p-8 md:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">Management</p>
                <h3 className="mt-2 font-heading text-3xl font-bold text-navy">Company Manager</h3>
                <p className="mt-1 text-muted-foreground">Lady Fatma Properties, {company.location}</p>
              </div>
              <div className="flex flex-col gap-3 border-t border-border pt-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <Languages className="size-4 text-gold" aria-hidden="true" />
                  Languages spoken
                </p>
                <ul className="flex flex-wrap gap-2">
                  {company.languages.map((l) => (
                    <li key={l} className="border border-border px-3 py-1.5 text-sm text-foreground">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
