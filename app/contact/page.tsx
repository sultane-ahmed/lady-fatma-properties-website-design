import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { ContactSection } from '@/components/sections/contact-section'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Lady Fatma Properties in Malindi, Kenya by phone, WhatsApp, or email to discuss construction, borehole, or community projects.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Build Something Meaningful Together."
        description="Reach our team by phone, WhatsApp, or email — or send your project details using the form below."
        image="/images/well-337-equipment.jpg"
      />
      <ContactSection />
    </>
  )
}
