'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { ArrowLink } from '@/components/site/primitives'
import { company } from '@/lib/site'

export function Hero() {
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
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-navy">
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      >
        <Image
          src="/images/hero-drilling.png"
          alt="Lady Fatma Properties drilling crew operating a borehole rig on site in coastal Kenya"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/70 to-navy/30" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/80 to-transparent" aria-hidden="true" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-36 lg:px-8 lg:pb-20">
        <motion.p
          {...rise(0.1)}
          className="mb-8 text-xs font-semibold uppercase tracking-[0.25em] text-gold md:text-sm"
        >
          Construction <span aria-hidden="true">•</span> Water Infrastructure <span aria-hidden="true">•</span>{' '}
          Humanitarian Services
        </motion.p>

        <h1 className="font-heading text-[2.9rem] font-extrabold leading-[0.95] tracking-tight text-navy-foreground sm:text-7xl lg:text-[7.5rem]">
          <motion.span {...rise(0.2)} className="block">
            Building Hope.
          </motion.span>
          <motion.span {...rise(0.35)} className="block text-gold">
            Creating Lasting
          </motion.span>
          <motion.span {...rise(0.45)} className="block text-gold">
            Impact.
          </motion.span>
        </h1>

        <div className="mt-10 grid gap-10 border-t border-navy-foreground/20 pt-8 lg:grid-cols-12 lg:items-end">
          <motion.p
            {...rise(0.6)}
            className="max-w-xl text-pretty text-lg leading-relaxed text-navy-foreground/80 lg:col-span-6"
          >
            Delivering quality construction, reliable water infrastructure, and meaningful humanitarian projects that
            improve lives and strengthen communities.
          </motion.p>
          <motion.div {...rise(0.7)} className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <ArrowLink href="/projects">Explore Our Projects</ArrowLink>
            <ArrowLink href="/contact#quote" variant="outline-light">
              Discuss Your Project
            </ArrowLink>
          </motion.div>
        </div>

        <div className="mt-12 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-navy-foreground/60">
          <a href="#who-we-are" className="flex items-center gap-3 hover:text-gold">
            <motion.span
              animate={reduce ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="flex size-9 items-center justify-center border border-navy-foreground/30"
            >
              <ArrowDown className="size-4" aria-hidden="true" />
            </motion.span>
            Scroll to explore
          </a>
          <span className="hidden sm:block">{company.location}</span>
        </div>
      </div>
    </section>
  )
}
