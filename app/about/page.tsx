import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { Intro } from '@/components/sections/intro'
import { MissionVision } from '@/components/sections/mission-vision'
import { WhyUs } from '@/components/sections/why-us'
import { Management } from '@/components/sections/management'
import { ContactSection } from '@/components/sections/contact-section'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Lady Fatma Properties is a professional, client-focused construction and community development company based in Malindi, Kenya.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Professional. Client-Focused. Community-Driven."
        description="We deliver construction, water infrastructure, and humanitarian projects with honesty, transparency, and a commitment to quality in every detail."
        image="/images/well-346-rig-check.jpg"
      />
      <Intro showCta={false} />
      <MissionVision />
      <WhyUs />
      <Management />
      <ContactSection />
    </>
  )
}
