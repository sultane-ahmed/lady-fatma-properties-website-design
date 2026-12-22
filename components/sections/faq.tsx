import { Plus } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/site/primitives'

export type FaqItem = { q: string; a: string }

export function Faq({ eyebrow = 'Questions', title, items }: { eyebrow?: string; title: string; items: FaqItem[] }) {
  return (
    <section className="bg-card py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} className="lg:col-span-5" />
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="border-t border-border">
            {items.map((item) => (
              <details key={item.q} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-heading text-lg font-bold text-navy marker:hidden md:text-xl [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="flex size-9 shrink-0 items-center justify-center border border-border transition-colors group-open:border-gold group-open:bg-gold">
                    <Plus className="size-4 transition-transform group-open:rotate-45" aria-hidden="true" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
