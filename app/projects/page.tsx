import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { ProjectsGallery } from '@/components/sections/projects-gallery'
import { FieldOperations } from '@/components/sections/field-operations'
import { ContactSection } from '@/components/sections/contact-section'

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
        title="Projects That Make a Difference."
        description="From borehole drilling to community programmes, explore the work our teams deliver on the ground."
        image="/images/water-pouring-joy.jpg"
      />
      <ProjectsGallery />
      <FieldOperations />
      <ContactSection />
    </>
  )
}
