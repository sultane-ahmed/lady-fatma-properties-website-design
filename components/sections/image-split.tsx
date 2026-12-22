import Image from 'next/image'
import type { ReactNode } from 'react'
import { Reveal, SectionHeading } from '@/components/site/primitives'
import { cn } from '@/lib/utils'

export function ImageSplit({
  eyebrow,
  title,
  image,
  imageAlt,
  secondaryImage,
  secondaryAlt,
  reverse = false,
  surface = 'background',
  id,
  children,
}: {
  eyebrow: string
  title: string
  image: string
  imageAlt: string
  secondaryImage?: string
  secondaryAlt?: string
  reverse?: boolean
  surface?: 'background' | 'card'
  id?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={cn('scroll-mt-20 py-24 lg:py-32', surface === 'card' ? 'bg-card' : 'bg-background')}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal className={cn('relative', reverse && 'lg:order-2', secondaryImage && 'pb-16 sm:pr-16')}>
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4]">
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          {secondaryImage ? (
            <div className="absolute bottom-0 right-0 aspect-square w-1/2 overflow-hidden border-8 border-background">
              <Image
                src={secondaryImage}
                alt={secondaryAlt ?? ''}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          ) : null}
        </Reveal>
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow={eyebrow} title={title} />
          <Reveal delay={0.1} className="flex flex-col gap-6">
            {children}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
