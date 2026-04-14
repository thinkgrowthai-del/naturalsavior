'use client'

import { useEffect, useRef } from 'react'

export default function Founder() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    el.querySelectorAll('.fade-in').forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="founder"
      ref={ref}
      style={{
        padding: '9rem 4rem',
        background: 'var(--parchment)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '7rem',
          maxWidth: '1100px',
          margin: '0 auto',
        }}
        className="founder-layout"
      >
        {/* Image placeholder */}
        <div
          className="fade-in founder-img"
          style={{
            width: '360px',
            minWidth: '360px',
            height: '480px',
            background: 'linear-gradient(155deg, var(--cream-deep), var(--lilac))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          {/* Decorative corner */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '-18px',
              right: '-18px',
              width: '90px',
              height: '90px',
              border: '0.5px solid var(--gold-light)',
            }}
          />
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'rgba(196,169,106,0.2)',
                margin: '0 auto 1rem',
              }}
            />
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '0.78rem',
                color: 'var(--light-text)',
                letterSpacing: '0.1em',
              }}
            >
              Founder portrait
            </span>
          </div>
        </div>

        {/* Text */}
        <div className="fade-in delay-1 founder-content" style={{ flex: 1 }}>
          <p className="section-label" style={{ marginBottom: '2rem' }}>
            A word from the founder
          </p>

          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
              fontStyle: 'italic',
              fontWeight: 300,
              color: 'var(--warm-text)',
              lineHeight: 1.3,
              marginBottom: '2rem',
            }}
          >
            Created from<br />a place of reflection.
          </h2>

          <p
            style={{
              fontSize: '0.92rem',
              lineHeight: 2.05,
              color: 'var(--muted-text)',
              fontWeight: 300,
              marginBottom: '1.4rem',
            }}
          >
            This space was created from a place of reflection. Of sitting quietly
            and asking — what does it truly mean to care for yourself, when you
            are guided by faith?
          </p>

          <p
            style={{
              fontSize: '0.92rem',
              lineHeight: 2.05,
              color: 'var(--muted-text)',
              fontWeight: 300,
            }}
          >
            Natural Savior is an offering — for the woman learning to choose
            peace, to embrace softness, and to honour who she is becoming. You
            are not behind. You are exactly where you are meant to be.
          </p>

          <div
            style={{
              marginTop: '2.5rem',
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.4rem',
              fontStyle: 'italic',
              color: 'var(--warm-text)',
            }}
          >
            — With love, always.
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .founder-layout {
            flex-direction: column !important;
            gap: 3rem !important;
          }
          .founder-img {
            width: 100% !important;
            min-width: unset !important;
            height: 320px !important;
          }
        }
        @media (max-width: 600px) {
          section {
            padding: 6rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  )
}
