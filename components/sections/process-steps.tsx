import { Reveal, SectionHeading } from '@/components/site/primitives'
import { cn } from '@/lib/utils'

export type Step = { title: string; text: string }

export function ProcessSteps({
  eyebrow,
  title,
  intro,
  steps,
  tone = 'navy',
}: {
  eyebrow: string
  title: string
  intro?: string
  steps: Step[]
  tone?: 'navy' | 'light'
}) {
  const dark = tone === 'navy'
  return (
    <section className={cn('py-24 lg:py-32', dark ? 'bg-navy' : 'bg-background')}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-16 grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading eyebrow={eyebrow} title={title} tone={dark ? 'light' : 'dark'} className="lg:col-span-7" />
          {intro ? (
            <Reveal delay={0.1} className="lg:col-span-5">
              <p
                className={cn(
                  'text-pretty text-lg leading-relaxed',
                  dark ? 'text-navy-foreground/70' : 'text-muted-foreground',
                )}
              >
                {intro}
              </p>
            </Reveal>
          ) : null}
        </div>
        <ol className={cn('grid gap-x-8 gap-y-12 sm:grid-cols-2', steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3')}>
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.08} className="flex h-full flex-col gap-4 border-t border-gold pt-6">
                <span className="font-heading text-sm font-bold tracking-[0.2em] text-gold">
                  Step {String(i + 1).padStart(2, '0')}
                </span>
                <h3
                  className={cn(
                    'font-heading text-2xl font-bold leading-tight',
                    dark ? 'text-navy-foreground' : 'text-navy',
                  )}
                >
                  {step.title}
                </h3>
                <p className={cn('leading-relaxed', dark ? 'text-navy-foreground/70' : 'text-muted-foreground')}>
                  {step.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
