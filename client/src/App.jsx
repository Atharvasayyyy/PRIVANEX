import { useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'

function Logo() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 17.5 9.2 6l3.6 7.2L16.4 6 20 17.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </span>
  )
}

function Brand({ small = false }) {
  return (
    <span className="brand">
      <Logo />
      <span className="brand-name">Privanex</span>
      {!small && <span className="brand-by">by ATS</span>}
    </span>
  )
}

const iconPaths = {
  type: 'M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11ZM7 9h.01M11 9h.01M15 9h.01M7 12.5h.01M11 12.5h.01M15 12.5h.01M8 15.5h8',
  signal: 'M12 12h.01M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8',
  shield: 'M12 3 5 6v5.5c0 4.3 3 8 7 9.5 4-1.5 7-5.2 7-9.5V6l-7-3ZM9 12l2 2 4-4',
  mask: 'M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6ZM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM4 20 20 4',
  hash: 'M5 9h14M5 15h14M10 4 8 20M16 4l-2 16',
  tag: 'M3 12V4h8l10 10-8 8L3 12ZM7.5 8.5h.01',
  browser: 'M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11ZM3 9h18M6 7h.01M8.5 7h.01',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8h.01',
  chevron: 'm6 9 6 6 6-6',
  external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
}

function Icon({ name, className = '' }) {
  return (
    <svg className={`svg-icon ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  )
}

function PromptPreview() {
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [protectedValue, setProtectedValue] = useState(reducedMotion)
  const [greenTraceComplete, setGreenTraceComplete] = useState(reducedMotion)
  const [animationKey, setAnimationKey] = useState(0)

  useEffect(() => {
    if (!greenTraceComplete || reducedMotion) return

    const timer = window.setTimeout(() => {
      setProtectedValue(false)
      setGreenTraceComplete(false)
      setAnimationKey((key) => key + 1)
    }, 700)

    return () => window.clearTimeout(timer)
  }, [greenTraceComplete, reducedMotion])

  function startProtection(event) {
    if (event.animationName === 'trace-green-border') setProtectedValue(true)
  }

  function finishProtection(event) {
    if (event.animationName === 'trace-green-border') setGreenTraceComplete(true)
  }

  return (
    <div className={`prompt-preview${protectedValue ? ' protected' : ''}`}>
      {!reducedMotion && (
        <svg key={animationKey} className="prompt-border-trace" viewBox="0 0 560 330" preserveAspectRatio="none" aria-hidden="true">
          <rect className="trace-red" x="2" y="2" width="556" height="326" rx="16" pathLength="1000" />
          <rect className="trace-green" x="2" y="2" width="556" height="326" rx="16" pathLength="1000" onAnimationStart={startProtection} onAnimationEnd={finishProtection} />
        </svg>
      )}
      <div className="preview-window" aria-hidden="true">
        <span /><span /><span />
        <em>chatgpt.com</em>
      </div>
      <div className={`prompt-status${protectedValue ? ' protected' : ''}`} aria-live="polite" aria-atomic="true">
        <span aria-hidden="true">{protectedValue ? '✓' : '◉'}</span>
        {protectedValue ? 'Sensitive item masked' : 'Likely sensitive item detected'}
      </div>
      <div className="prompt-composer" aria-label="ChatGPT prompt input">
        <span className="composer-add" aria-hidden="true">+</span>
        <div className="composer-text" aria-live="polite">
          Call me on{' '}
          <mark className={protectedValue ? 'mask-value' : undefined}>
            {protectedValue ? '******3210' : '98765 43210'}
          </mark>
        </div>
        <div className="composer-tools" aria-hidden="true">
          <span className="composer-think">
            <svg className="think-icon" viewBox="0 0 24 24" fill="none">
              <path d="M12 4.5a4 4 0 0 0-7.3 2.2 3.7 3.7 0 0 0-.2 6.5 3.7 3.7 0 0 0 4 5.8 4 4 0 0 0 3.5 1.8V4.5Z" />
              <path d="M12 4.5a4 4 0 0 1 7.3 2.2 3.7 3.7 0 0 1 .2 6.5 3.7 3.7 0 0 1-4 5.8 4 4 0 0 1-3.5 1.8M8 9.5c1.7 0 2.5 1 2.5 2.5M7.5 15c1.5-.2 2.5.5 3 1.8m5.5-7.3c-1.7 0-2.5 1-2.5 2.5m4 3c-1.5-.2-2.5.5-3 1.8" />
            </svg>
            Think
          </span>
          <svg className="composer-mic" viewBox="0 0 24 24" fill="none">
            <rect x="9" y="3" width="6" height="12" rx="3" />
            <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-4 0h8" />
          </svg>
          <span className="composer-voice">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 10v4m4-8v12m4-15v18m4-14v10m4-8v6" />
            </svg>
          </span>
        </div>
      </div>
      <div className="prompt-actions" aria-hidden="true">
        <span className={`prompt-action${protectedValue ? ' active' : ''}`}><Icon name="mask" />Mask</span>
        <span className="prompt-action"><Icon name="hash" />Hash</span>
        <span className="prompt-action"><Icon name="tag" />Tokenize</span>
      </div>
      <p className="prompt-note">Preview of the extension inside ChatGPT</p>
    </div>
  )
}

function WorkspaceIcon({ workspace }) {
  if (workspace === 'chatgpt') {
    return (
      <svg className="workspace-icon chatgpt-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="4" ry="8" />
        <ellipse cx="12" cy="12" rx="4" ry="8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="4" ry="8" transform="rotate(120 12 12)" />
      </svg>
    )
  }

  if (workspace === 'claude') {
    return (
      <svg className="workspace-icon claude-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 1.5 14.1 9.9 22.5 12l-8.4 2.1L12 22.5l-2.1-8.4L1.5 12l8.4-2.1L12 1.5Z" />
      </svg>
    )
  }

  return (
    <svg className="workspace-icon gemini-icon" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="gemini-mark-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4285F4" />
          <stop offset=".5" stopColor="#9B72CB" />
          <stop offset="1" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path fill="url(#gemini-mark-gradient)" d="M12 1.5c1.3 5.2 2.8 7.7 4.2 9s3.3 2 6.3 2.5c-3 .5-4.9 1.2-6.3 2.5s-2.9 3.8-4.2 7c-1.3-3.2-2.8-5.7-4.2-7S4.5 13 1.5 12.5c3-.5 4.9-1.2 6.3-2.5s2.9-3.8 4.2-8.5Z" />
    </svg>
  )
}

const steps = [
  { icon: 'type', tone: 'blue', title: 'Type or paste', text: 'Write in ChatGPT as usual.' },
  { icon: 'signal', tone: 'cyan', title: 'See the signal', text: 'Green means nothing known was detected. Amber means a possible match. Red means a likely sensitive item.', signals: true },
  { icon: 'shield', tone: 'purple', title: 'Protect and send', text: 'Choose an action, then use the normal Send button.' },
]

const protections = [
  { icon: 'mask', tone: 'blue', title: 'Mask', text: 'Hides most of the value and keeps the last few characters.', example: '******3210' },
  { icon: 'hash', tone: 'purple', title: 'Hash', text: 'Turns the value into a one-way code using a secret key.', example: 'h_7f3a9c2e' },
  { icon: 'tag', tone: 'cyan', title: 'Tokenize', text: 'Replaces the value with a label the AI can still refer to.', example: '<PHONE_1>' },
]

const privacyPoints = [
  { icon: 'browser', tone: 'cyan', text: 'Your prompt is not sent to a Privanex server for scanning.' },
  { icon: 'clock', tone: 'cyan', text: 'No prompt history by default.' },
  { icon: 'info', tone: 'gray', text: 'What you submit, including anything left unprotected, still goes to your AI provider.' },
]

const faqs = [
  ['Does it catch everything?', 'No. It can miss sensitive details or flag harmless text.'],
  ['Which AI tools does it support?', 'We are starting with ChatGPT.'],
  ['Do I have to change how I use ChatGPT?', 'No. Type as usual, choose an action when something is flagged, then use the normal Send button.'],
  ['Is it available now?', 'It is in development. Join early access and we will reach out when it is ready.'],
]

const launchTimestamp = new Date('2027-01-02T22:42:53+05:30').getTime()

function LaunchCountdown() {
  const [remaining, setRemaining] = useState(() => Math.max(0, launchTimestamp - Date.now()))

  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = Math.max(0, launchTimestamp - Date.now())
      setRemaining(next)
      if (next === 0) window.clearInterval(timer)
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  if (remaining === 0) {
    return <p className="launch-countdown" role="status">Launching now</p>
  }

  const hours = Math.floor(remaining / 3_600_000)
  const minutes = Math.floor((remaining % 3_600_000) / 60_000)
  const seconds = Math.floor((remaining % 60_000) / 1000)

  return (
    <div className="launch-countdown" role="timer" aria-label={`Launching in ${hours} hours, ${minutes} minutes, ${seconds} seconds`}>
      <span className="countdown-title">Launching in</span>
      <div className="countdown-units" aria-hidden="true">
        <span><strong>{String(hours).padStart(2, '0')}</strong><small>Hours</small></span>
        <span><strong>{String(minutes).padStart(2, '0')}</strong><small>Minutes</small></span>
        <span><strong>{String(seconds).padStart(2, '0')}</strong><small>Seconds</small></span>
      </div>
    </div>
  )
}

function Footer({ note }) {
  return (
    <footer className="footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <Brand />
          <p>{note ?? `© ${new Date().getFullYear()} ATS. Independent product. Not affiliated with the Government of India.`}</p>
        </div>
        {!note && (
          <nav className="footer-links" aria-label="Footer">
            <a href="#how-it-works">How it works</a>
            <a href="#privacy">Privacy</a>
            <a href="#dpdp-rules">DPDP Rules</a>
            <a href="#faq">FAQ</a>
          </nav>
        )}
      </div>
    </footer>
  )
}

function LandingPage() {
  return (
    <div className="landing">
      <header className="topbar">
        <div className="nav-shell">
          <Link to="/" className="brand-link" aria-label="Privanex home"><Brand /></Link>
          <nav className="nav-links" aria-label="Main">
            <a href="#how-it-works">How it works</a>
            <a href="#privacy">Privacy</a>
            <a href="#faq">FAQ</a>
          </nav>
          <Link to="/early-access" className="nav-button">Early access</Link>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="hero-content">
            <a className="announcement" href="#dpdp-rules">
              <span className="live-dot" /> India has notified the DPDP Rules, 2025 <span aria-hidden="true">→</span>
            </a>
            <h1><span>Think before you send.</span><span>Protect what you type.</span></h1>
            <p>Privanex is a Chrome extension we are building for ChatGPT. It checks your prompt inside your browser and helps you hide sensitive details before you press Send.</p>
            <div className="hero-actions">
              <Link to="/early-access" className="button primary">Join early access</Link>
            </div>
            <LaunchCountdown />
          </div>
        </section>

        <section id="how-it-works" className="section">
          <div className="section-head">
            <h2>How it works</h2>
            <p>Three steps, all inside ChatGPT.</p>
          </div>
          <div className="how-grid">
            <ol className="step-column">
              {steps.map((step, index) => (
                <li key={step.title} className="card step">
                  <span className="step-number">{index + 1}</span>
                  <div>
                    <h3><Icon name={step.icon} className={step.tone} />{step.title}</h3>
                    <p>{step.text}</p>
                    {step.signals && (
                      <div className="signals">
                        <span><i className="green" />Nothing known</span>
                        <span><i className="amber" />Possible match</span>
                        <span><i className="red" />Likely sensitive</span>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <PromptPreview />
          </div>
        </section>

        <section className="section border-top">
          <div className="section-head">
            <h2>Protection</h2>
            <p>Pick how each sensitive item is handled before it leaves your browser.</p>
          </div>
          <div className="three-grid">
            {protections.map((item) => (
              <article key={item.title} className="card protection">
                <div>
                  <h3><Icon name={item.icon} className={item.tone} />{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <div className="code">
                  <span className="code-from">98765 43210</span>
                  <span className="code-arrow" aria-hidden="true">→</span>
                  <span className="code-to">{item.example}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="privacy" className="section border-top split">
          <div className="section-head">
            <h2>Scanned in your browser</h2>
            <p>Detection runs on your device, before anything is sent.</p>
          </div>
          <ul className="privacy-list">
            {privacyPoints.map((point) => (
              <li key={point.text}><Icon name={point.icon} className={point.tone} />{point.text}</li>
            ))}
          </ul>
        </section>

        <section id="dpdp-rules" className="section border-top">
          <div className="section-head rules-copy">
            <h2>India&apos;s data protection rules are here</h2>
            <p>Parliament passed the Digital Personal Data Protection Act in August 2023. The government notified the DPDP Rules in November 2025. They apply in phases, with the main obligations starting in May 2027.</p>
          </div>
          <div className="rules-grid">
            <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014" target="_blank" rel="noreferrer" className="card rule"><h3>Government notifies DPDP Rules to empower citizens and protect privacy<Icon name="external" className="rule-arrow" /></h3><small>Press Information Bureau, 14 November 2025</small></a>
            <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf" target="_blank" rel="noreferrer" className="card rule"><h3>Digital Personal Data Protection Rules, 2025 (Gazette notification)<Icon name="external" className="rule-arrow" /></h3><small>Ministry of Electronics and IT, 13 November 2025</small></a>
          </div>
          <p className="disclaimer">Privanex is an independent product. It is not affiliated with or endorsed by the Government of India, and using it does not by itself make anyone DPDP compliant.</p>
        </section>

        <section id="faq" className="section border-top split">
          <div className="section-head">
            <h2>FAQ</h2>
            <p>Still unsure? <Link to="/early-access">Join early access</Link> and ask us directly.</p>
          </div>
          <div className="accordion">
            {faqs.map(([question, answer], index) => (
              <details key={question} open={index === 0}>
                <summary>{question}<Icon name="chevron" className="chevron" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section border-top cta">
          <h2>Be first to try Privanex.</h2>
          <p>We are inviting early users as the Chrome extension takes shape.</p>
          <Link to="/early-access" className="button primary">Join early access</Link>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function EarlyAccessPage() {
  const [workspace, setWorkspace] = useState('chatgpt')
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  async function submit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')

    const formData = new FormData(event.currentTarget)
    const apiBaseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')
    const response = await fetch(`${apiBaseUrl}/api/early-access`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        workspace,
        otherProductsUpdates: formData.get('updates') === 'on',
      }),
    }).catch(() => {
      setSubmitError('We could not reach the server. Please try again.')
      return null
    })

    if (!response) {
      setIsSubmitting(false)
      return
    }

    if (!response.ok) {
      const result = await response.json().catch(() => null)
      setSubmitError(result?.message || 'We could not submit your request. Please try again.')
      setIsSubmitting(false)
      return
    }

    setSubmitted(true)
    setIsSubmitting(false)
  }

  return (
    <div className="registration">
      <header className="topbar"><div className="registration-nav"><Link to="/" className="brand-link"><Brand small /></Link><Link to="/" className="nav-button">Overview</Link></div></header>
      <main className="registration-main">
        <section className="registration-card">
          <h1><span>Join early access.</span><span>Protect what you type.</span></h1>
          <div className="form-card">
            {submitted ? (
              <div className="success"><span className="success-icon">✓</span><h2>You are on the early access list</h2><p>We will reach out when the Privanex Chrome extension is ready.</p></div>
            ) : (
              <form onSubmit={submit}>
                <label>Full name<input required name="name" autoComplete="name" placeholder="Aarav Sharma" /></label>
                <label>Work email<input required type="email" name="email" autoComplete="email" placeholder="you@company.in" /></label>
                <label>Phone number <em>(optional)</em><input type="tel" name="phone" autoComplete="tel" placeholder="+91 98765 43210" /></label>
                <fieldset className="workspace">
                  <legend>Primary AI workspace</legend>
                  <div>
                    {['chatgpt', 'claude', 'gemini'].map((item) => (
                      <label key={item} className={workspace === item ? 'active' : ''}>
                        <input type="radio" name="workspace" value={item} checked={workspace === item} onChange={() => setWorkspace(item)} />
                        <WorkspaceIcon workspace={item} />
                        {item === 'chatgpt' ? 'ChatGPT' : item === 'claude' ? 'Claude' : 'Gemini'}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label className="checkbox"><input type="checkbox" name="updates" /><span>Get early updates about other products from ATS.</span></label>
                {submitError && <p className="form-error" role="alert">{submitError}</p>}
                <button type="submit" className="button primary submit" disabled={isSubmitting}>{isSubmitting ? 'Submitting…' : 'Request early access'}</button>
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer note="Independent product. Not affiliated with the Government of India." />
    </div>
  )
}

export default function App() {
  useEffect(() => {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date())
    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]))
    const date = `${values.year}-${values.month}-${values.day}`
    const storageKey = `privanex-visit-${date}`

    if (window.sessionStorage.getItem(storageKey)) return

    window.sessionStorage.setItem(storageKey, '1')
    const apiBaseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')
    fetch(`${apiBaseUrl}/api/visits`, { method: 'POST', keepalive: true }).catch(() => {})
  }, [])

  return <Routes><Route path="/" element={<LandingPage />} /><Route path="/early-access" element={<EarlyAccessPage />} /></Routes>
}
