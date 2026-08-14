import { useMemo, useState, type FormEvent } from 'react'
import { restaurant } from '../../data/restaurant'
import { Reveal } from '../ui/Reveal'
import { Icon } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'

type FormState = {
  name: string
  phone: string
  email: string
  date: string
  time: string
  guests: string
  request: string
}

const initialForm: FormState = {
  name: '',
  phone: '',
  email: '',
  date: '',
  time: '',
  guests: '2',
  request: '',
}

type FieldName = keyof FormState

const labels: Record<FieldName, string> = {
  name: 'Name',
  phone: 'Phone',
  email: 'Email (optional)',
  date: 'Date',
  time: 'Time',
  guests: 'Number of Guests',
  request: 'Special Request (optional)',
}

export function ReservationSection() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')

  const today = useMemo(() => new Date().toISOString().split('T')[0], [])

  const setField = (field: FieldName, value: string) => {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const validate = (): boolean => {
    const next: Partial<Record<FieldName, string>> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.phone.trim()) next.phone = 'Please enter your phone number.'
    else if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number.'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!form.date) next.date = 'Please choose a date.'
    if (!form.time) next.time = 'Please choose a time.'
    if (!form.guests || Number(form.guests) < 1) next.guests = 'At least 1 guest.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const buildMessage = () =>
    [
      `Reservation request — ${restaurant.name}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : '',
      `Date: ${form.date}`,
      `Time: ${form.time}`,
      `Guests: ${form.guests}`,
      form.request.trim() ? `Special request: ${form.request.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('sending')
    const mode = restaurant.reservation.mode

    if (mode === 'endpoint' && restaurant.reservation.endpoint) {
      fetch(restaurant.reservation.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, restaurant: restaurant.name }),
      })
        .then(() => setStatus('done'))
        .catch(() => {
          setStatus('idle')
          setErrors((prev) => ({ ...prev, request: 'Something went wrong. Please call us instead.' }))
        })
      return
    }

    if (mode === 'whatsapp') {
      window.open(`${restaurant.phone.wa}?text=${encodeURIComponent(buildMessage())}`, '_blank')
    } else if (mode === 'tel') {
      window.location.href = restaurant.phone.tel
    } else if (mode === 'mailto') {
      const subject = `Reservation request for ${restaurant.name}`
      window.location.href = `mailto:${restaurant.reservation.email || ''}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`
    }
    setStatus('done')
  }

  const inputClasses = (hasError?: string) =>
    `w-full rounded-xl border bg-cream-50/95 px-4 py-3 text-charcoal-900 placeholder:text-charcoal-700/40 transition-colors focus:border-gold-500 focus:outline-none ${
      hasError ? 'border-red-500/70' : 'border-charcoal-900/15'
    }`

  return (
    <section id="reserve" className="relative overflow-hidden bg-charcoal-950 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(184,147,74,0.18), transparent 45%), radial-gradient(circle at 80% 80%, rgba(184,147,74,0.12), transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div>
          <SectionHeading
            align="left"
            tone="light"
            eyebrow="Reservations"
            title="Reserve Your Table"
            subtitle={`Planning a visit? Book ahead and we'll take care of the rest. ${restaurant.reservation.notice}`}
          />
          <Reveal delay={160}>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/30 text-gold-400">
                  <Icon name="phone" size={20} />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-cream-200/60">Prefer to call?</p>
                  <a href={restaurant.phone.tel} className="mt-0.5 block font-display text-2xl text-cream-50 transition-colors hover:text-gold-300">
                    {restaurant.phone.display}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/30 text-gold-400">
                  <Icon name="clock" size={20} />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-cream-200/60">Hours</p>
                  <p className="mt-0.5 text-lg text-cream-100/90">{restaurant.hours.display}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/30 text-gold-400">
                  <Icon name="check" size={20} />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-cream-200/60">Good to know</p>
                  <p className="mt-0.5 text-lg text-cream-100/90">Accepts reservations · Dine-in available</p>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-3xl border border-cream-50/10 bg-charcoal-900/70 p-6 shadow-soft backdrop-blur-sm sm:p-9"
          >
            {status === 'done' ? (
              <div className="flex flex-col items-center py-12 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-500 text-charcoal-950">
                  <Icon name="check" size={32} />
                </span>
                <h3 className="mt-6 font-display text-3xl font-medium text-cream-50">Request Sent</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream-200/80">
                  {restaurant.reservation.mode === 'whatsapp'
                    ? 'Your reservation request has been prepared in WhatsApp. The Mayflower will confirm your booking shortly.'
                    : 'Thank you — The Mayflower will contact you to confirm your reservation. Requests are not confirmed automatically.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm)
                    setStatus('idle')
                  }}
                  className="mt-7 text-sm font-medium text-gold-400 underline-offset-4 hover:underline"
                >
                  Make another request
                </button>
              </div>
            ) : (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="res-name" className="mb-1.5 block text-sm font-medium text-cream-100">
                      {labels.name} <span className="text-gold-400">*</span>
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => setField('name', e.target.value)}
                      className={inputClasses(errors.name)}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="res-phone" className="mb-1.5 block text-sm font-medium text-cream-100">
                      {labels.phone} <span className="text-gold-400">*</span>
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Your phone number"
                      value={form.phone}
                      onChange={(e) => setField('phone', e.target.value)}
                      className={inputClasses(errors.phone)}
                      aria-invalid={!!errors.phone}
                    />
                    {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="res-email" className="mb-1.5 block text-sm font-medium text-cream-100">
                      {labels.email}
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setField('email', e.target.value)}
                      className={inputClasses(errors.email)}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="res-date" className="mb-1.5 block text-sm font-medium text-cream-100">
                      {labels.date} <span className="text-gold-400">*</span>
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={(e) => setField('date', e.target.value)}
                      className={inputClasses(errors.date)}
                      aria-invalid={!!errors.date}
                    />
                    {errors.date && <p className="mt-1.5 text-xs text-red-400">{errors.date}</p>}
                  </div>

                  <div>
                    <label htmlFor="res-time" className="mb-1.5 block text-sm font-medium text-cream-100">
                      {labels.time} <span className="text-gold-400">*</span>
                    </label>
                    <input
                      id="res-time"
                      type="time"
                      value={form.time}
                      onChange={(e) => setField('time', e.target.value)}
                      className={inputClasses(errors.time)}
                      aria-invalid={!!errors.time}
                    />
                    {errors.time && <p className="mt-1.5 text-xs text-red-400">{errors.time}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="res-guests" className="mb-1.5 block text-sm font-medium text-cream-100">
                      {labels.guests} <span className="text-gold-400">*</span>
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => setField('guests', e.target.value)}
                      className={`${inputClasses(errors.guests)} appearance-none`}
                    >
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'guest' : 'guests'}
                        </option>
                      ))}
                      <option value="12+">12+ (group)</option>
                    </select>
                    {errors.guests && <p className="mt-1.5 text-xs text-red-400">{errors.guests}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="res-request" className="mb-1.5 block text-sm font-medium text-cream-100">
                      {labels.request}
                    </label>
                    <textarea
                      id="res-request"
                      rows={3}
                      placeholder="Window table, birthday, high chair…"
                      value={form.request}
                      onChange={(e) => setField('request', e.target.value)}
                      className={inputClasses()}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-base font-medium tracking-wide text-charcoal-950 shadow-[0_10px_30px_-10px_rgba(184,147,74,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : 'Request Reservation'}
                  <Icon name="arrow-right" size={20} />
                </button>
                <p className="mt-4 text-center text-xs leading-relaxed text-cream-200/60">
                  {restaurant.reservation.notice}
                </p>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
