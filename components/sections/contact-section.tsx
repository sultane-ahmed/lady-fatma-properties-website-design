import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/site/primitives'
import { company } from '@/lib/site'
import { ContactForm } from './contact-form'

const channels = [
  { icon: Phone, label: 'Phone', value: company.phone, href: company.phoneHref },
  { icon: MessageCircle, label: 'WhatsApp', value: company.phone, href: company.whatsapp, external: true },
  { icon: Mail, label: 'Email', value: company.email, href: `mailto:${company.email}` },
  { icon: MapPin, label: 'Location', value: company.location },
]

export function ContactSection() {
  return (
    <section id="quote" className="scroll-mt-20 bg-muted py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <SectionHeading eyebrow="Contact Us" title="Let's Build Something Meaningful Together.">
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Tell us about your construction, water, or community project. We respond in Arabic, English, and
              Turkish.
            </p>
          </SectionHeading>
          <ul className="flex flex-col border-t border-border">
            {channels.map(({ icon: Icon, label, value, href, external }, i) => {
              const inner = (
                <>
                  <span className="flex size-11 shrink-0 items-center justify-center bg-navy text-gold">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                      {label}
                    </span>
                    <span className="break-all font-semibold text-navy">{value}</span>
                  </span>
                </>
              )
              return (
                <Reveal key={label} delay={i * 0.06}>
                  <li className="border-b border-border">
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="flex items-center gap-4 py-5 transition-colors hover:text-forest"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 py-5">{inner}</div>
                    )}
                  </li>
                </Reveal>
              )
            })}
          </ul>
        </div>
        <Reveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
