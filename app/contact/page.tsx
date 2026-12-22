import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { ContactSection } from '@/components/sections/contact-section'
import { ProcessSteps } from '@/components/sections/process-steps'
import { Faq } from '@/components/sections/faq'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Lady Fatma Properties in Malindi, Kenya by phone, WhatsApp, or email to discuss construction, borehole, or community projects.',
}

const nextSteps = [
  { title: 'Send Your Details', text: 'Use the form, call, WhatsApp, or email us with a short description of your project.' },
  { title: 'We Get in Touch', text: 'A member of our team contacts you to understand your needs and answer questions.' },
  { title: 'Assessment', text: 'Where needed, we review the site or community need before recommending a solution.' },
  { title: 'Your Proposal', text: 'You receive a clear plan with scope, timeline, and costs so you can decide.' },
]

const faqs = [
  {
    q: 'Where are you based?',
    a: 'Our team is based in Malindi, Kenya. Contact us to discuss projects in your location.',
  },
  {
    q: 'Which languages can we communicate in?',
    a: 'We can communicate in Arabic, English, and Turkish.',
  },
  {
    q: 'What is the fastest way to reach you?',
    a: 'WhatsApp or a phone call is usually the quickest. You can also email us or send the quote form at any time.',
  },
  {
    q: 'What should I include in my enquiry?',
    a: 'Tell us the type of project, the location, and any timeline or budget you have in mind. Photos of the site are helpful too.',
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Build Something"
        highlight="Meaningful Together."
        description="Reach our team by phone, WhatsApp, or email — or send your project details using the form below."
        image="/images/malindi-office.png"
        imageAlt="Lady Fatma Properties team member taking a client call at the Malindi office"
        nextId="contact-start"
      />
      <ContactSection />
      <ProcessSteps
        eyebrow="What Happens Next"
        title="A Simple Path From Enquiry to Plan."
        steps={nextSteps}
      />
      <Faq title="Before You Get in Touch." items={faqs} />
    </>
  )
}
