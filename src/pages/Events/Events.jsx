import { useState } from 'react'
import useSeo from '../../hooks/useSeo'
import './Events.css'

const WEB3FORMS_ACCESS_KEY = '11254d29-6802-4a15-85cb-14f108798fab'

const INITIAL = { name: '', email: '' }

// Add real events here as they are scheduled.
// Each entry: { month, day, title, dateLine, time, location, description, tiers, cta }
const EVENTS = [
  {
    month: 'Feb',
    day: '23',
    title: 'Oliver for Judge Taco Party Campaign Kickoff',
    dateLine: 'Tuesday, February 23, 2027',
    time: '4:30 PM – 6:30 PM',
    location: 'American Legion Post 12, 393 Ohio St., Elyria, OH 44035',
    description:
      'Join Brandon Oliver to kick off the campaign for Elyria Municipal Court Judge — tacos, drinks, dessert, and a great candidate.',
    tiers: [
      { amount: '$25',     label: 'Per person — food, drink, and dessert ticket' },
      { amount: '$100',    label: 'Table sponsor — includes 2 tickets' },
      { amount: '$250',    label: 'Beverage/dessert sponsor — includes 4 tickets' },
      { amount: '$500+',   label: 'Event sponsor — includes 8 tickets' },
    ],
    cta: {
      href: 'https://secure.actblue.com/donate/brandonoliverforjudgetacoparty',
      label: 'Get Tickets & Sponsorships',
    },
    checkNote:
      'Prefer to pay by check? Make it payable to Oliver for Judge and mail it to Oliver for Judge, 1059 Gulf Rd., Elyria, OH 44035.',
  },
]

export default function Events() {
  useSeo({
    title: 'Campaign Events & Appearances | Brandon Oliver for Judge',
    description:
      'Upcoming events for Brandon G. Oliver’s 2027 campaign for Elyria Municipal Court Judge — including the Oliver for Judge Taco Party Campaign Kickoff on February 23, 2027. Sign up to be notified first.',
    path: '/events',
  })
  const [form, setForm]           = useState(INITIAL)
  const [errors, setErrors]       = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult]       = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function validate() {
    const next = {}
    if (!form.name.trim())  next.name  = 'Name is required.'
    if (!form.email.trim()) {
      next.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.'
    }
    return next
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setSubmitting(true)
    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        name:    form.name,
        email:   form.email,
        subject: `Event Updates Request: ${form.name}`,
        message: `New event updates sign-up:\nName: ${form.name}\nEmail: ${form.email}`,
        redirect: false,
      }
      const res  = await fetch('https://api.web3forms.com/submit', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body:    JSON.stringify(payload),
      })
      const data = await res.json()
      if (data.success) {
        setResult({ success: true })
        setForm(INITIAL)
      } else {
        setResult({ success: false, message: data.message || 'Something went wrong. Please try again.' })
      }
    } catch {
      setResult({ success: false, message: 'Could not submit. Please check your connection and try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="events-page">
      <div className="events-inner container">

        {/* Header */}
        <div className="events-header">
          <p className="events-eyebrow">Campaign Calendar</p>
          <h1 className="events-title">Upcoming Events</h1>
          <div className="events-divider" aria-hidden="true" />
        </div>

        {/* Events list or placeholder */}
        {EVENTS.length > 0 ? (
          <div className="events-list">
            {EVENTS.map((ev, i) => (
              <div key={i} className="event-card">
                <div className="event-date-block">
                  <span className="event-month">{ev.month}</span>
                  <span className="event-day">{ev.day}</span>
                </div>
                <div className="event-info">
                  <h3>{ev.title}</h3>
                  <p className="event-meta">
                    {ev.dateLine} · {ev.time}
                    {ev.location ? ` · ${ev.location}` : ''}
                  </p>
                  {ev.description && <p className="event-desc">{ev.description}</p>}

                  {ev.tiers?.length > 0 && (
                    <ul className="event-tiers">
                      {ev.tiers.map(tier => (
                        <li key={tier.amount}>
                          <span className="event-tier-amount">{tier.amount}</span>
                          <span className="event-tier-label">{tier.label}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {ev.cta && (
                    <div className="event-actions">
                      <a
                        href={ev.cta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        {ev.cta.label}
                      </a>
                    </div>
                  )}

                  {ev.checkNote && <p className="event-check-note">{ev.checkNote}</p>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="events-placeholder" role="status">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8"  y1="2" x2="8"  y2="6"/>
              <line x1="3"  y1="10" x2="21" y2="10"/>
            </svg>
            <p>Events are being scheduled — sign up below to be the first to know!</p>
          </div>
        )}

        {/* Sign-up form */}
        <div className="events-signup">
          <h2 className="events-signup-heading">Send Me Updates</h2>
          <p className="events-signup-sub">
            Enter your information below and we'll notify you about upcoming campaign events,
            town halls, and ways to get involved.
          </p>

          {result?.success ? (
            <div className="signup-success" role="status" aria-live="polite">
              <div className="signup-success-icon" aria-hidden="true">✓</div>
              <h3>You're signed up!</h3>
              <p>Thanks for your interest. We'll keep you posted on events and campaign news.</p>
            </div>
          ) : (
            <form className="signup-form" onSubmit={handleSubmit} noValidate aria-label="Event updates sign-up">
              {result?.success === false && (
                <div className="form-error-banner" role="alert">{result.message}</div>
              )}

              <div className="form-row-2">
                {/* Name */}
                <div className="form-group">
                  <label htmlFor="ev-name" className="form-label">
                    Full Name <span className="required-mark" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="ev-name"
                    name="name"
                    type="text"
                    className={`form-input${errors.name ? ' is-error' : ''}`}
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    aria-required="true"
                    placeholder="Jane Smith"
                  />
                  {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="form-group">
                  <label htmlFor="ev-email" className="form-label">
                    Email <span className="required-mark" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="ev-email"
                    name="email"
                    type="email"
                    className={`form-input${errors.email ? ' is-error' : ''}`}
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    aria-required="true"
                    placeholder="jane@example.com"
                  />
                  {errors.email && <p className="field-error" role="alert">{errors.email}</p>}
                </div>
              </div>

              <div className="form-footer">
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Sending…' : 'Send Me Updates'}
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </main>
  )
}
