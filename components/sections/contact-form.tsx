'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react'
import { company, services } from '@/lib/site'
import { cn } from '@/lib/utils'

type Fields = { name: string; email: string; phone: string; service: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const empty: Fields = { name: '', email: '', phone: '', service: '', message: '' }

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.phone && !/^[+\d][\d\s()-]{6,}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number.'
  if (!f.service) e.service = 'Please choose a service.'
  if (f.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).'
  if (f.message.length > 2000) e.message = 'Please keep your message under 2000 characters.'
  return e
}

function composeMessage(f: Fields) {
  return [
    `Project inquiry — ${f.service}`,
    '',
    `Name: ${f.name}`,
    `Email: ${f.email}`,
    f.phone ? `Phone: ${f.phone}` : null,
    '',
    f.message,
  ]
    .filter((l) => l !== null)
    .join('\n')
}

const inputClass =
  'w-full border border-input bg-card px-4 py-3.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-navy focus:ring-2 focus:ring-gold/50'

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [ready, setReady] = useState<Fields | null>(null)

  const set = (k: keyof Fields) => (v: string) => {
    setFields((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.getElementById(`field-${first}`)?.focus()
      return
    }
    setReady(fields)
  }

  if (ready) {
    const body = composeMessage(ready)
    return (
      <div className="flex flex-col gap-6 border border-border bg-card p-8 md:p-10" role="status">
        <CheckCircle2 className="size-10 text-forest" aria-hidden="true" />
        <h3 className="font-heading text-2xl font-bold text-navy">Your inquiry is ready to send.</h3>
        <p className="leading-relaxed text-muted-foreground">
          Choose how you&apos;d like to send it. Your details are pre-filled — just press send in WhatsApp or your
          email app, and our team will respond as soon as possible.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={`${company.whatsapp}?text=${encodeURIComponent(body)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-forest px-6 py-4 text-sm font-semibold text-navy-foreground hover:bg-navy"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Send via WhatsApp
          </a>
          <a
            href={`mailto:${company.email}?subject=${encodeURIComponent(
              `Project inquiry — ${ready.service}`,
            )}&body=${encodeURIComponent(body)}`}
            className="inline-flex items-center justify-center gap-2 bg-navy px-6 py-4 text-sm font-semibold text-navy-foreground hover:bg-forest"
          >
            <Mail className="size-4" aria-hidden="true" />
            Send via Email
          </a>
        </div>
        <button
          type="button"
          onClick={() => setReady(null)}
          className="w-fit text-sm font-medium text-navy underline underline-offset-4 hover:text-forest"
        >
          Edit my inquiry
        </button>
      </div>
    )
  }

  const field = (k: keyof Fields, label: string, required: boolean, input: React.ReactNode) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={`field-${k}`} className="text-sm font-semibold text-navy">
        {label}
        {required ? <span className="text-forest"> *</span> : <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {input}
      {errors[k] && (
        <p id={`error-${k}`} className="text-sm text-destructive">
          {errors[k]}
        </p>
      )}
    </div>
  )

  const aria = (k: keyof Fields) => ({
    id: `field-${k}`,
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `error-${k}` : undefined,
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6 border border-border bg-card p-8 md:p-10">
      <div className="grid gap-6 md:grid-cols-2">
        {field(
          'name',
          'Full Name',
          true,
          <input
            {...aria('name')}
            autoComplete="name"
            value={fields.name}
            onChange={(e) => set('name')(e.target.value)}
            className={cn(inputClass, errors.name && 'border-destructive')}
          />,
        )}
        {field(
          'email',
          'Email Address',
          true,
          <input
            {...aria('email')}
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => set('email')(e.target.value)}
            className={cn(inputClass, errors.email && 'border-destructive')}
          />,
        )}
        {field(
          'phone',
          'Phone Number',
          false,
          <input
            {...aria('phone')}
            type="tel"
            autoComplete="tel"
            placeholder="+254"
            value={fields.phone}
            onChange={(e) => set('phone')(e.target.value)}
            className={cn(inputClass, errors.phone && 'border-destructive')}
          />,
        )}
        {field(
          'service',
          'Service Required',
          true,
          <select
            {...aria('service')}
            value={fields.service}
            onChange={(e) => set('service')(e.target.value)}
            className={cn(inputClass, 'appearance-none', errors.service && 'border-destructive')}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>,
        )}
      </div>
      {field(
        'message',
        'Project Details',
        true,
        <textarea
          {...aria('message')}
          rows={6}
          maxLength={2000}
          value={fields.message}
          onChange={(e) => set('message')(e.target.value)}
          placeholder="Tell us about your project, location, and timeline."
          className={cn(inputClass, 'resize-y', errors.message && 'border-destructive')}
        />,
      )}
      <button
        type="submit"
        className="w-fit bg-gold px-8 py-4 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-navy-foreground"
      >
        Submit Inquiry
      </button>
    </form>
  )
}
