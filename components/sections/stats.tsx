'use client'

import { animate, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { SectionHeading, useOnceInView } from '@/components/site/primitives'
import { stats } from '@/lib/site'

function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const { ref, inView } = useOnceInView<HTMLSpanElement>()
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, value, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, value])

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  )
}

export function Stats() {
  const allPending = stats.every((s) => s.value === null)

  return (
    <section className="bg-navy py-24 text-navy-foreground lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="By the Numbers" title="Our Commitment in Action." tone="light" />
          {allPending && (
            <p className="max-w-sm text-sm leading-relaxed text-navy-foreground/60">
              Verified figures will be published here once confirmed by the company. We do not display estimates.
            </p>
          )}
        </div>

        <dl className="grid grid-cols-2 border-t border-navy-foreground/15 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-4 border-b border-navy-foreground/15 py-10 pr-4 lg:border-b-0 ${
                i > 0 ? 'lg:border-l lg:pl-8' : ''
              } ${i % 2 === 1 ? 'border-l pl-6 lg:pl-8' : ''}`}
            >
              <dd className="order-1 font-heading text-6xl font-extrabold leading-none text-gold md:text-7xl">
                {s.value === null ? (
                  <span aria-label="Figure pending verification" className="text-navy-foreground/25">
                    —
                  </span>
                ) : (
                  <Counter value={s.value} suffix={s.suffix} />
                )}
              </dd>
              <dt className="order-2 text-sm font-semibold uppercase tracking-[0.15em] text-navy-foreground/80">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
