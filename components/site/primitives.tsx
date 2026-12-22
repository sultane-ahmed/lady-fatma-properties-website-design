'use client'

import Link from 'next/link'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, tone = 'dark' }: { children: ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em]',
        tone === 'dark' ? 'text-forest' : 'text-gold',
      )}
    >
      <span className="h-px w-8 bg-gold" aria-hidden="true" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  tone = 'dark',
  className,
  children,
}: {
  eyebrow: string
  title: string
  tone?: 'dark' | 'light'
  className?: string
  children?: ReactNode
}) {
  return (
    <Reveal className={cn('flex flex-col gap-5', className)}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          'text-balance font-heading text-4xl font-bold leading-[1.05] md:text-5xl lg:text-6xl',
          tone === 'dark' ? 'text-navy' : 'text-navy-foreground',
        )}
      >
        {title}
      </h2>
      {children}
    </Reveal>
  )
}

export function ArrowLink({
  href,
  children,
  variant = 'gold',
  className,
}: {
  href: string
  children: ReactNode
  variant?: 'gold' | 'outline-light' | 'navy' | 'outline-dark'
  className?: string
}) {
  const styles = {
    gold: 'bg-gold text-navy hover:bg-navy-foreground',
    navy: 'bg-navy text-navy-foreground hover:bg-forest',
    'outline-light': 'border border-navy-foreground/40 text-navy-foreground hover:border-gold hover:text-gold',
    'outline-dark': 'border border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-navy-foreground',
  }
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-3 px-6 py-4 text-sm font-semibold transition-colors',
        styles[variant],
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  )
}

export function useOnceInView<T extends Element>() {
  const ref = useRef<T>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return { ref, inView }
}
