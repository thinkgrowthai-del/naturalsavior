'use client'

import { useEffect, useRef, useState } from 'react'

export default function EmailCapture() {
  const ref = useRef<HTMLElement>(null)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.2 }
    )
    el.querySelectorAll('.fade-in').forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section
      id="join"
      ref={ref}
      style={{
        padding: '8rem 2rem',
        background: 'var(--lilac)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background orb */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-80px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '420px',
          height: '420px',
          background: 'rgba(201,190,221,0.4)',
          borderRadius: '50%',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      {/* Heading */}
      <h2
        className="fade-in"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(2rem, 4vw, 3.2rem)',
          fontStyle: 'italic',
          fontWeight: 300,
          color: 'var(--warm-text)',
          marginBottom: '1.5rem',
          position: 'relative',
        }}
      >
        Stay close to the space.
      </h2>

      {/* Subtext */}
      <p
        className="fade-in delay-1"
        style={{
          fontSize: '0.92rem',
          lineHeight: 1.95,
          color: 'var(--muted-text)',
          maxWidth: '440px',
          margin: '0 auto 3.5rem',
          fontWeight: 300,
          position: 'relative',
        }}
      >
        Receive gentle reminders to return to stillness, to realign, and to
        embrace your becoming.
      </p>

      {/* Form */}
      {!submitted ? (
        <form
          onSubmit={handleSubmit}
          className="fade-in delay-2"
          style={{
            display: 'flex',
            maxWidth: '420px',
            margin: '0 auto',
            border: '0.5px solid rgba(196,169,106,0.3)',
            background: 'rgba(254,253,251,0.85)',
            position: 'relative',
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            style={{
              flex: 1,
              padding: '1.1rem 1.5rem',
              border: 'none',
              background: 'transparent',
              fontFamily: "'Jost', sans-serif",
              fontSize: '0.82rem',
              fontWeight: 300,
              color: 'var(--warm-text)',
              outline: 'none',
              letterSpacing: '0.04em',
            }}
          />
          <button
            type="submit"
            style={{
              padding: '1.1rem 1.8rem',
              background: 'var(--gold)',
              border: 'none',
              fontFamily: "'Jost', sans-serif",
              fontSize: '0.65rem',
              fontWeight: 300,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--parchment)',
              cursor: 'pointer',
              transition: 'background 0.4s ease',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.background = 'var(--warm-text)')
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.background = 'var(--gold)')
            }
          >
            Join quietly
          </button>
        </form>
      ) : (
        <div
          className="fade-in"
          style={{
            position: 'relative',
            maxWidth: '420px',
            margin: '0 auto',
            padding: '2rem',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.4rem',
              fontStyle: 'italic',
              color: 'var(--warm-text)',
              marginBottom: '0.8rem',
            }}
          >
            Welcome to the space.
          </div>
          <p
            style={{
              fontSize: '0.82rem',
              color: 'var(--muted-text)',
              fontWeight: 300,
              letterSpacing: '0.04em',
            }}
          >
            We&apos;ll be in touch — gently.
          </p>
        </div>
      )}
    </section>
  )
}
