import { useState } from 'react'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export default function NewsletterSignup({
  heading = 'Get the updates',
  blurb = 'One short email when a new article is published, no spam, unsubscribe anytime.',
  inline = false,
}: {
  heading?: string
  blurb?: string
  /** compact variant for the homepage hook band; ids get an -inline prefix so the page keeps unique ids */
  inline?: boolean
}) {
  const idp = inline ? 'newsletter-inline' : 'newsletter'
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'submitting') return

    const form = e.currentTarget
    const data = new FormData(form)

    setStatus('submitting')
    try {
      // Server-side function adds the address to a Resend audience; the API key
      // stays in Vercel env, never in the browser.
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          'bot-field': (data.get('bot-field') as string | null) ?? '',
        }),
      })
      if (!res.ok) throw new Error(`Unexpected response: ${res.status}`)
      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <section className={inline ? 'newsletter newsletter-inline' : 'newsletter'} aria-labelledby={`${idp}-heading`}>
        <div className="newsletter-kicker">Stay in the loop</div>
        <h2 id={`${idp}-heading`} className="newsletter-heading">
          You&rsquo;re on the list.
        </h2>
        <p className="newsletter-blurb">
          Thank you. When a new article is published, it will land in your
          inbox.
        </p>
      </section>
    )
  }

  return (
    <section className={inline ? 'newsletter newsletter-inline' : 'newsletter'} aria-labelledby={`${idp}-heading`}>
      <div className="newsletter-kicker">Stay in the loop</div>
      <h2 id={`${idp}-heading`} className="newsletter-heading">
        {heading}
      </h2>
      <p className="newsletter-blurb">{blurb}</p>

      <form onSubmit={handleSubmit} className="newsletter-form">
        <p className="newsletter-hp" aria-hidden="true">
          <label>
            Don&rsquo;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>

        <label htmlFor={`${idp}-email`} className="newsletter-label">
          Email address
        </label>
        <div className="newsletter-row">
          <input
            id={`${idp}-email`}
            type="email"
            name="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="newsletter-input"
            autoComplete="email"
          />
          <button
            type="submit"
            className="newsletter-button"
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Signing up…' : 'Get updates'}
          </button>
        </div>

        {status === 'error' && (
          <p className="newsletter-error" role="alert">
            Something went wrong. Please try again in a moment.
          </p>
        )}
      </form>
    </section>
  )
}
