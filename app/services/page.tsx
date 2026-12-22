import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { ServiceIndex } from '@/components/sections/service-index'
import { ServicesDetail } from '@/components/sections/services-detail'
import { ProcessSteps } from '@/components/sections/process-steps'
import { ImageSplit } from '@/components/sections/image-split'
import { Faq } from '@/components/sections/faq'
import { CtaBand } from '@/components/sections/cta-band'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Water well construction, mosque and madrasa projects, food distribution, Qurbani, humanitarian support, and construction & engineering services in Kenya.',
}

const engagement = [
  { title: 'Enquiry', text: 'Contact us by phone, WhatsApp, or the quote form with the details of your project.' },
  { title: 'Assessment', text: 'We review the site and requirements, and agree the scope with you.' },
  { title: 'Proposal', text: 'You receive a clear plan covering the work, timeline, and costs.' },
  { title: 'Delivery', text: 'Our teams carry out the work and keep you informed along the way.' },
  { title: 'Handover', text: 'The finished project is tested, handed over, and ready for use.' },
  { title: 'Ongoing Support', text: 'We remain available for questions, maintenance, and future work.' },
]

const faqs = [
  {
    q: 'Do you build both hand-dug wells and machine-drilled boreholes?',
    a: 'Yes. We construct traditional hand-dug wells and machine-drilled boreholes, and recommend the right option after assessing the site.',
  },
  {
    q: 'Can the water system run on solar power?',
    a: 'Yes. We install solar-powered and electric water supply systems, depending on what suits the location and budget.',
  },
  {
    q: 'Can I sponsor a project on behalf of someone else?',
    a: 'Yes. Donors can fund wells, food programmes, and Qurbani on behalf of family members or loved ones. Contact us to arrange it.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on the type of project and site conditions. We give you a timeline once we have assessed your requirements.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Solutions That"
        highlight="Build Communities."
        description="Six areas of work, one commitment: professional delivery that creates lasting, positive change."
        image="/images/rig-detail.png"
        imageAlt="Borehole drilling rig operated by Lady Fatma Properties"
      />
      <ServiceIndex />
      <ServicesDetail />
      <ProcessSteps
        eyebrow="Working With Us"
        title="From First Call to Handover."
        intro="A clear, predictable process for every client, donor, and community partner."
        steps={engagement}
      />
      <ImageSplit
        eyebrow="Sustainable Water Systems"
        title="Water That Keeps Flowing."
        image="/images/solar-pump.png"
        imageAlt="Solar panels powering a borehole pump with a raised water tank"
        reverse
      >
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          A borehole is only as good as the system that brings its water to the surface. We fit pumps, storage tanks,
          and distribution points, powered by solar or mains electricity, so communities have a dependable supply.
        </p>
        <ul className="flex flex-col gap-3">
          {['Solar-powered pumping', 'Electric supply systems', 'Raised storage tanks', 'Community tap points'].map(
            (item) => (
              <li key={item} className="flex items-center gap-3 font-medium text-navy">
                <span className="size-1.5 shrink-0 bg-gold" aria-hidden="true" />
                {item}
              </li>
            ),
          )}
        </ul>
      </ImageSplit>
      <Faq title="Common Questions About Our Services." items={faqs} />
      <CtaBand
        title="Ready to Discuss Your Project?"
        text="Share your requirements and our team will recommend the right service and next steps."
        image="/images/hero-drilling.png"
      />
    </>
  )
}
