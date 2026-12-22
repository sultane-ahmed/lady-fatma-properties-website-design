import { MessageCircle } from 'lucide-react'
import { company } from '@/lib/site'

export function WhatsAppButton() {
  return (
    <a
      href={company.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Lady Fatma Properties on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-forest py-3 pl-4 pr-5 text-sm font-semibold text-navy-foreground shadow-xl shadow-navy/30 transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  )
}
