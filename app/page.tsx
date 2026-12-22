import { Hero } from '@/components/sections/hero'
import { Intro } from '@/components/sections/intro'
import { ServicesGrid } from '@/components/sections/services-grid'
import { Stats } from '@/components/sections/stats'
import { ProjectsGallery } from '@/components/sections/projects-gallery'
import { FieldOperations } from '@/components/sections/field-operations'
import { WhyUs } from '@/components/sections/why-us'
import { MissionVision } from '@/components/sections/mission-vision'
import { Commitment } from '@/components/sections/commitment'
import { Management } from '@/components/sections/management'
import { ContactSection } from '@/components/sections/contact-section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesGrid />
      <Stats />
      <ProjectsGallery withFilters={false} limit={5} />
      <FieldOperations />
      <WhyUs />
      <MissionVision />
      <Commitment />
      <Management />
      <ContactSection />
    </>
  )
}
