'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { company, navItems } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Logo } from './logo'

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'bg-navy/95 shadow-lg shadow-navy/20 backdrop-blur-md'
          : 'bg-gradient-to-b from-navy/70 to-transparent',
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="/" aria-label="Lady Fatma Properties home" className="shrink-0">
          <Logo className="h-11 md:h-12" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'relative px-3 py-2 text-sm font-medium text-navy-foreground/80 transition-colors hover:text-navy-foreground',
                    'after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100',
                    isActive(item.href) && 'text-navy-foreground after:scale-x-100',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact#quote"
            className="hidden items-center gap-2 bg-gold px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy-foreground sm:inline-flex"
          >
            Request a Quote
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative flex size-11 items-center justify-center text-navy-foreground lg:hidden"
          >
            <span
              className={cn(
                'absolute h-0.5 w-6 bg-current transition-transform duration-300',
                open ? 'rotate-45' : '-translate-y-2',
              )}
            />
            <span className={cn('absolute h-0.5 w-6 bg-current transition-opacity', open && 'opacity-0')} />
            <span
              className={cn(
                'absolute h-0.5 w-6 bg-current transition-transform duration-300',
                open ? '-rotate-45' : 'translate-y-2',
              )}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-20 bottom-0 flex flex-col justify-between overflow-y-auto bg-navy px-5 pb-10 pt-6 lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.05 }}
                    className="border-b border-navy-foreground/10"
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between py-4 font-heading text-2xl font-semibold text-navy-foreground',
                        isActive(item.href) && 'text-gold',
                      )}
                    >
                      {item.label}
                      <ArrowUpRight className="size-5 text-gold" aria-hidden="true" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-col gap-4 pt-8">
              <Link
                href="/contact#quote"
                className="flex items-center justify-center gap-2 bg-gold px-5 py-4 font-semibold text-navy"
              >
                Request a Quote
              </Link>
              <a href={company.phoneHref} className="flex items-center gap-3 text-navy-foreground/80">
                <Phone className="size-4 text-gold" aria-hidden="true" />
                {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 text-navy-foreground/80">
                <Mail className="size-4 text-gold" aria-hidden="true" />
                {company.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
