import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { ProjectsGallery } from '@/components/sections/projects-gallery'
import { BoreholeProcess } from '@/components/sections/borehole-process'
import { FieldOperations } from '@/components/sections/field-operations'
import { QuoteBand } from '@/components/sections/quote-band'
import { CtaBand } from '@/components/sections/cta-band'

export const metadata: Metadata = {
  title: 'Our Projects',
  description:
    'Borehole drilling, completed water wells, mosque and madrasa development, food distribution, and humanitarian programmes by Lady Fatma Properties.',
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Projects"
        title="Projects That"
        highlight="Make a Difference."
        description="From borehole drilling to community programmes, explore the work our teams deliver on the ground."
        image="/images/water-flowing.png"
        imageAlt="Clean water flowing from a completed borehole"
      />
      <ProjectsGallery />
      <BoreholeProcess />
      <FieldOperations />
      <QuoteBand
        image="/images/children-water.png"
        quote="Clean water close to home changes everything — for families, schools, and whole communities."
        attribution="Our Water Projects"
      />
      <CtaBand
        title="Have a Project in Mind?"
        text="Whether it is a borehole, a mosque, or a community programme, we would like to hear about it."
        image="/images/mosque.png"
      />
    </>
  )
}
