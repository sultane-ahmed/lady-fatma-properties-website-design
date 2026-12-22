import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { ImageSplit } from '@/components/sections/image-split'
import { MissionVision } from '@/components/sections/mission-vision'
import { WhyUs } from '@/components/sections/why-us'
import { ProcessSteps } from '@/components/sections/process-steps'
import { QuoteBand } from '@/components/sections/quote-band'
import { Management } from '@/components/sections/management'
import { CtaBand } from '@/components/sections/cta-band'
import { company } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Lady Fatma Properties is a professional, client-focused construction and community development company based in Malindi, Kenya.',
}

const approach = [
  { title: 'Listen', text: 'We meet clients and local leaders to understand the genuine need before proposing anything.' },
  { title: 'Plan', text: 'We assess the site, agree the scope, and set a clear plan for delivery and budget.' },
  { title: 'Build', text: 'Qualified crews carry out the work with careful execution and attention to detail.' },
  { title: 'Hand Over', text: 'We test, hand over, and stay in touch so the project keeps serving its community.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Professional. Honest."
        highlight="Community-Driven."
        description="We deliver construction, water infrastructure, and humanitarian projects with honesty, transparency, and a commitment to quality in every detail."
        image="/images/about-planning.png"
        imageAlt="Lady Fatma Properties project team reviewing building plans on site"
      />

      <ImageSplit
        eyebrow="Our Story"
        title="Built in Malindi. Serving Communities."
        image="/images/team-site.png"
        imageAlt="Lady Fatma Properties crew working together on a construction site"
        secondaryImage="/images/water-well.png"
        secondaryAlt="A completed community water well"
      >
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          {company.name} is a professional and client-focused company based in {company.location}. We combine
          construction expertise with a deep commitment to the communities we serve — building homes and facilities,
          drilling boreholes, and organising humanitarian programmes that improve daily life.
        </p>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          Our work is guided by professionalism, honesty, and transparency, so every client and donor can trust that
          their project is delivered properly and every contribution reaches its intended beneficiaries.
        </p>
        <div className="flex flex-col gap-3 border-t border-border pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">We work in</p>
          <ul className="flex flex-wrap gap-2">
            {company.languages.map((lang) => (
              <li key={lang} className="bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground">
                {lang}
              </li>
            ))}
          </ul>
        </div>
      </ImageSplit>

      <MissionVision />
      <ProcessSteps
        eyebrow="Our Approach"
        title="How Every Project Moves Forward."
        intro="Whether it is a family home, a borehole, or a feeding programme, we follow the same four steps."
        steps={approach}
      />
      <WhyUs />
      <QuoteBand
        image="/images/community.png"
        quote="We measure our success by the lives we improve and the communities we strengthen."
        attribution={company.shortName}
      />
      <Management />
      <CtaBand
        title="Work With a Team You Can Trust."
        text="Tell us about your construction, water, or community project and we will guide you through the next steps."
        image="/images/construction.png"
      />
    </>
  )
}
