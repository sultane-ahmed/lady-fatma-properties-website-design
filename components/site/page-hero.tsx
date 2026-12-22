'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ChevronRight } from 'lucide-react'
import { company } from '@/lib/site'

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt,
  nextId = 'content',
}: {
  eyebrow: string
  title: string
  highlight?: string
  description: string
  image: string
  imageAlt: string
  nextId?: string
}) {
  const reduce = useReducedMotion()
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 32 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <>
      <section className="relative isolate flex min-h-[86svh] flex-col justify-end overflow-hidden bg-navy">
        <motion.div
          className="absolute inset-0 -z-10"
          initial={reduce ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: 'easeOut' }}
        >
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/70 to-navy/30" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/85 to-transparent" aria-hidden="true" />

        <div className="mx-auto w-full max-w-7xl px-5 pb-14 pt-36 lg:px-8 lg:pb-16">
          <motion.nav {...rise(0.05)} aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-navy-foreground/60">
              <li>
                <Link href="/" className="hover:text-gold">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="text-gold">
                {eyebrow}
              </li>
            </ol>
          </motion.nav>

          <h1 className="max-w-5xl text-balance font-heading text-5xl font-extrabold leading-[0.98] tracking-tight text-navy-foreground sm:text-6xl lg:text-8xl">
            <motion.span {...rise(0.15)} className="block">
              {title}
            </motion.span>
            {highlight ? (
              <motion.span {...rise(0.3)} className="block text-gold">
                {highlight}
              </motion.span>
            ) : null}
          </h1>

          <div className="mt-10 flex flex-col gap-8 border-t border-navy-foreground/20 pt-8 lg:flex-row lg:items-end lg:justify-between">
            <motion.p
              {...rise(0.45)}
              className="max-w-xl text-pretty text-lg leading-relaxed text-navy-foreground/80"
            >
              {description}
            </motion.p>
            <motion.a
              {...rise(0.55)}
              href={`#${nextId}`}
              className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-navy-foreground/60 hover:text-gold"
            >
              <motion.span
                animate={reduce ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="flex size-9 items-center justify-center border border-navy-foreground/30"
              >
                <ArrowDown className="size-4" aria-hidden="true" />
              </motion.span>
              Scroll to explore
              <span className="hidden sm:inline">
                <span aria-hidden="true"> · </span>
                {company.location}
              </span>
            </motion.a>
          </div>
        </div>
      </section>
      <span id={nextId} className="block scroll-mt-20" aria-hidden="true" />
    </>
  )
}
