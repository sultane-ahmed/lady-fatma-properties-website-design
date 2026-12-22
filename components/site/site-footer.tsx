import Link from 'next/link'
import { Briefcase, Camera, Globe, Mail, MapPin, MessageCircle, Phone, Play } from 'lucide-react'
import { company, navItems, services } from '@/lib/site'
import { Logo } from './logo'

const socials = [
  { label: 'Facebook', icon: Globe },
  { label: 'Instagram', icon: Camera },
  { label: 'LinkedIn', icon: Briefcase },
  { label: 'YouTube', icon: Play },
]

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="border-b border-navy-foreground/10">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <p className="max-w-4xl text-balance font-heading text-3xl font-bold leading-tight md:text-5xl">
            Serving Humanity. <span className="text-gold">Building Hope.</span> Creating Lasting Impact.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Logo className="h-14 w-fit" />
          <p className="max-w-sm leading-relaxed text-navy-foreground/70">
            Professional, client-focused construction, borehole drilling, and community development from Malindi,
            Kenya — carried out with honesty, transparency, and accountability.
          </p>
          <ul className="flex gap-2" aria-label="Social media (coming soon)">
            {socials.map(({ label, icon: Icon }) => (
              <li key={label}>
                <span
                  title={`${label} — link coming soon`}
                  className="flex size-10 items-center justify-center border border-navy-foreground/15 text-navy-foreground/60"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  <span className="sr-only">{label} (coming soon)</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Company</h2>
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-navy-foreground/70 transition-colors hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Services</h2>
          <ul className="flex flex-col gap-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="text-navy-foreground/70 transition-colors hover:text-gold"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Head Office</h2>
          <ul className="flex flex-col gap-4 text-navy-foreground/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              {company.location}
            </li>
            <li>
              <a href={company.phoneHref} className="flex gap-3 hover:text-gold">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                {company.phone}
              </a>
            </li>
            <li>
              <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-gold">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex gap-3 break-all hover:text-gold">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-navy-foreground/50 md:flex-row md:justify-between lg:px-8">
          <p>© 2026 LADY FATMA PROPERTIES. All Rights Reserved.</p>
          <p>Malindi, Kenya</p>
        </div>
      </div>
    </footer>
  )
}
