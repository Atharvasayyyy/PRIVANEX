import { FormEvent, useState } from 'react'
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

function Brand({ small = false }: { small?: boolean }) {
  return (
    <span className="brand">
      <Logo />
      <span className="brand-name">Privanex</span>
      {!small && <span className="brand-by">by ATS</span>}
    </span>
  )
}

function WorkspaceIcon({ workspace }: { workspace: string }) {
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

function LandingPage() {
  return (
    <div className="landing">
      <header className="topbar">
        <div className="nav-shell">
          <Link to="/" className="brand-link"><Brand /></Link>
          <Link to="/early-access" className="nav-button">Early access</Link>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="hero-content">
            <a className="announcement" href="#dpdp-rules">
              <span className="live-dot" /> India has notified the DPDP Rules, 2025 <span>→</span>
            </a>
            <h1><span>Think before you send.</span><span>Protect what you type.</span></h1>
            <p>Privanex is a Chrome extension we are building for ChatGPT. It checks your prompt inside your browser and helps you hide sensitive details before you press Send.</p>
            <div className="hero-actions">
              <Link to="/early-access" className="button primary">Join early access</Link>
              <a href="#how-it-works" className="button secondary">See how it works</a>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section">
          <h2>How it works</h2>
          <div className="how-grid">
            <div className="step-column">
              <article className="card"><h3><span className="icon blue">⌨</span>Type or paste</h3><p>Write in ChatGPT as usual.</p></article>
              <article className="card"><h3><span className="icon cyan">◎</span>See the signal</h3><p>Green means nothing known was detected. Amber means a possible match. Red means a likely sensitive item.</p><div className="signals"><span><i className="green" />Nothing known</span><span><i className="amber" />Possible match</span><span><i className="red" />Likely sensitive</span></div></article>
              <article className="card"><h3><span className="icon purple">♢</span>Protect and send</h3><p>Choose an action, then use the normal Send button.</p></article>
            </div>
            <div className="prompt-preview">
              <div className="prompt-status"><span>◉</span> Likely sensitive item detected</div>
              <div className="prompt-text">Call me on <mark>98765 43210</mark></div>
              <div className="prompt-footer"><span>ChatGPT prompt input</span><b>↑</b></div>
            </div>
          </div>
        </section>

        <section className="section border-top">
          <h2>Protection</h2>
          <div className="three-grid">
            <article className="card protection"><h3><span className="icon blue">◉</span>Mask</h3><div className="code">9876543210 becomes ******3210</div></article>
            <article className="card protection"><h3><span className="icon purple">#</span>Hash</h3><div className="code text-code">turns a value into a one-way code using a secret key</div></article>
            <article className="card protection"><h3><span className="icon cyan">◇</span>Tokenize</h3><div className="code text-code">replaces a value with a label such as <code>&lt;PHONE_1&gt;</code></div></article>
          </div>
        </section>

        <section id="privacy" className="section privacy border-top">
          <h2>Scanned in your browser</h2>
          <ul>
            <li><span className="icon cyan">▣</span>Your prompt is not sent to a Privanex server for scanning.</li>
            <li><span className="icon cyan">◷</span>No prompt history by default.</li>
            <li><span className="icon gray">i</span>What you submit, including anything left unprotected, still goes to your AI provider.</li>
          </ul>
        </section>

        <section id="dpdp-rules" className="section border-top">
          <div className="rules-copy">
            <h2>India&apos;s data protection rules are here</h2>
            <p>Parliament passed the Digital Personal Data Protection Act in August 2023. The government notified the DPDP Rules in November 2025. They apply in phases, with the main obligations starting in May 2027.</p>
          </div>
          <div className="rules-grid">
            <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014" target="_blank" rel="noreferrer" className="card rule"><h3>Government notifies DPDP Rules to empower citizens and protect privacy ↗</h3><small>Press Information Bureau, 14 November 2025</small></a>
            <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf" target="_blank" rel="noreferrer" className="card rule"><h3>Digital Personal Data Protection Rules, 2025 (Gazette notification) ↗</h3><small>Ministry of Electronics and IT, 13 November 2025</small></a>
          </div>
          <p className="disclaimer">Privanex is an independent product. It is not affiliated with or endorsed by the Government of India, and using it does not by itself make anyone DPDP compliant.</p>
        </section>

        <section id="faq" className="section faq border-top">
          <h2>FAQ</h2>
          <div className="accordion">
            {[
              ['Does it catch everything?', 'No. It can miss sensitive details or flag harmless text.'],
              ['Which AI tools does it support?', 'We are starting with ChatGPT.'],
              ['Is it available now?', 'It is in development.'],
            ].map(([question, answer], index) => (
              <details key={question} open={index === 0}><summary>{question}<span aria-hidden="true">⌄</span></summary><p>{answer}</p></details>
            ))}
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-shell"><Brand /><div className="footer-links"><a href="#privacy">Privacy</a><a href="#dpdp-rules">DPDP Rules</a></div></div>
      </footer>
    </div>
  )
}

function EarlyAccessPage() {
  const [workspace, setWorkspace] = useState('chatgpt')
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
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
                <label>Full name<input required name="name" placeholder="Aarav Sharma" /></label>
                <label>Work email<input required type="email" name="email" placeholder="you@company.in" /></label>
                <label>Phone number<input type="tel" name="phone" placeholder="+91 98765 43210" /></label>
                <div className="workspace"><span>Primary AI workspace</span><div role="radiogroup" aria-label="Primary AI workspace">{['chatgpt', 'claude', 'gemini'].map((item) => (<button key={item} type="button" role="radio" aria-checked={workspace === item} className={workspace === item ? 'active' : ''} onClick={() => setWorkspace(item)}><WorkspaceIcon workspace={item} />{item === 'chatgpt' ? 'ChatGPT' : item === 'claude' ? 'Claude' : 'Gemini'}</button>))}</div></div>
                <label className="checkbox"><input type="checkbox" name="updates" /><span>Get early updates about other products from ATS.</span></label>
                {submitError && <p className="form-error" role="alert">{submitError}</p>}
                <button type="submit" className="button primary submit" disabled={isSubmitting}>{isSubmitting ? 'Submitting…' : 'Request early access'}</button>
              </form>
            )}
          </div>
        </section>
      </main>
      <footer className="footer registration-footer"><div className="footer-shell"><Brand /><p>Independent product. Not affiliated with the Government of India.</p></div></footer>
    </div>
  )
}

export default function App() {
  return <Routes><Route path="/" element={<LandingPage />} /><Route path="/early-access" element={<EarlyAccessPage />} /></Routes>
}
