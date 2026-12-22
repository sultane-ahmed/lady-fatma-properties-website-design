import Image from 'next/image'
import { cn } from '@/lib/utils'

/** Crops the supplied 16:9 logo artwork down to its wordmark band. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('relative block aspect-[4.2/1] overflow-hidden', className)}>
      <Image
        src="/images/logo-full.jpg"
        alt="Lady Fatma Properties — Construction and Borehole Drilling Services"
        fill
        priority
        sizes="260px"
        className="object-cover"
        style={{ objectPosition: '50% 48%' }}
      />
    </span>
  )
}
