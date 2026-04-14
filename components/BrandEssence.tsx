'use client'

import { useEffect, useRef } from 'react'

export default function BrandEssence() {
  const ref = useRef<HTMLElement>(null)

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

  return (
    <section
      id="essence"
      ref={ref}
      style={{
        padding: '10rem 2rem',
        textAlign: 'center',
        background: 'var(--parchment)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top gold line */}
      <hr className="gold-divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      {/* Decorative ornament */}
      <div
        aria-hidden="true"
        className="fade-in"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '3rem',
          color: 'var(--gold-light)',
          lineHeight: 1,
          marginBottom: '2.5rem',
          letterSpacing: '0.5em',
        }}
      >
        ✦
      </div>

      {/* Brand text */}
      <p
        className="fade-in delay-1"
        style={{
          maxWidth: '580px',
          margin: '0 auto',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(1.2rem, 2.5vw, 1.65rem)',
          fontWeight: 300,
          lineHeight: 1.95,
          color: 'var(--warm-text)',
          fontStyle: 'italic',
        }}
      >
        Natural Savior is a faith-led approach to self-care. Rooted in intention.
        Guided by stillness. Created for the woman who feels the shift… and is
        learning to embrace it with softness.
      </p>

      {/* Label */}
      <p
        className="fade-in delay-2 section-label"
        style={{ marginTop: '3.5rem' }}
      >
        Est. with purpose
      </p>

      {/* Bottom gold line */}
      <hr className="gold-divider" style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} />
    </section>
  )
}
