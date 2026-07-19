import { useState } from 'react'
import Button from '../ui/Button.jsx'
import { company } from '../../data/company.js'

const SYSTEM_OPTIONS = [
  'Fire Pump / Hydrant / Sprinkler',
  'Water Spray / Mist / Foam',
  'CO2 / Clean Agent / Nitrogen Injection',
  'Detection, Alarm & PA',
  'CCTV, Automation & IoT',
  'HVAC / Dust Suppression',
  'Portable Extinguishers & Refilling',
  'AMC / Audit / Training',
]

const initial = { name: '', company: '', phone: '', email: '', system: '', message: '' }

/** Quote request form — inline, accessible validation; no page reload — PRD §10.2.
 *  NOTE: submission endpoint is an open question (PRD §14) — wire `submit()` to your
 *  email/CRM/form-service endpoint when confirmed. */
export default function QuoteForm() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (!values.name.trim()) er.name = 'Please tell us your name.'
    if (!values.phone.trim()) er.phone = 'A phone number lets an engineer call you back.'
    else if (!/^[+\d][\d\s\-()]{7,}$/.test(values.phone.trim())) er.phone = 'That phone number doesn\u2019t look right.'
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email.trim())) er.email = 'That email doesn\u2019t look right.'
    if (!values.system) er.system = 'Select the system or service you need.'
    return er
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) return
    // TODO(PRD §14): POST `values` to the confirmed endpoint (email / CRM webhook / form service).
    setSent(true)
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-tan bg-white p-10 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ember/10 text-2xl">✓</span>
        <h2 className="mt-5 font-display text-2xl font-bold text-graphite">Enquiry received.</h2>
        <p className="mx-auto mt-3 max-w-sm text-[15px] text-warmgrey">
          A Phoenix engineer will reply within one working day. For anything urgent, call{' '}
          <a href={company.phoneHref} className="font-semibold text-ember">{company.phone}</a>.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-tan bg-white p-7 md:p-9">
      <h2 className="font-display text-2xl font-bold text-graphite">Request a quote</h2>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field label="Your name *" id="name" value={values.name} onChange={set('name')} error={errors.name} autoComplete="name" />
        <Field label="Company" id="company" value={values.company} onChange={set('company')} autoComplete="organization" />
        <Field label="Phone *" id="phone" type="tel" value={values.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" />
        <Field label="Email" id="email" type="email" value={values.email} onChange={set('email')} error={errors.email} autoComplete="email" />
      </div>
      <div className="mt-5">
        <label htmlFor="system" className="text-sm font-semibold text-graphite">What do you need? *</label>
        <select
          id="system"
          value={values.system}
          onChange={set('system')}
          aria-invalid={!!errors.system}
          aria-describedby={errors.system ? 'system-error' : undefined}
          className={`mt-2 w-full rounded-md border bg-white px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-ember ${errors.system ? 'border-ember' : 'border-tan'}`}
        >
          <option value="">— select a system or service —</option>
          {SYSTEM_OPTIONS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        {errors.system && <p id="system-error" role="alert" className="mt-1.5 text-sm text-ember">{errors.system}</p>}
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="text-sm font-semibold text-graphite">Site, industry &amp; anything else</label>
        <textarea
          id="message"
          rows="4"
          value={values.message}
          onChange={set('message')}
          className="mt-2 w-full rounded-md border border-tan bg-white px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-ember"
          placeholder="e.g. Warehouse block, 4,000 m², Jamshedpur — need sprinkler + hydrant coverage"
        />
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-5">
        <Button type="submit">Send enquiry →</Button>
        <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="text-sm font-semibold text-ember hover:text-[#C93518]">
          or WhatsApp us — response is faster
        </a>
      </div>
    </form>
  )
}

function Field({ label, id, error, type = 'text', ...rest }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-graphite">{label}</label>
      <input
        id={id}
        type={type}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 w-full rounded-md border bg-white px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-ember ${error ? 'border-ember' : 'border-tan'}`}
        {...rest}
      />
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-ember">{error}</p>}
    </div>
  )
}
