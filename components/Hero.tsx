'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

export default function Hero() {
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    // Slight delay for a graceful entrance
    const t = setTimeout(() => {
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background:
          'linear-gradient(160deg, #FAF6F1 0%, #F0E8D8 40%, #E8E0F0 100%)',
      }}
    >
      {/* Soft background orbs */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: '#E8D9B4',
          top: '-120px',
          right: '-100px',
          filter: 'blur(90px)',
          opacity: 0.45,
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: '#C9BEDD',
          bottom: '-80px',
          left: '-100px',
          filter: 'blur(90px)',
          opacity: 0.4,
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: '320px',
          height: '320px',
          borderRadius: '50%',
          background: '#C8D4C3',
          top: '38%',
          left: '28%',
          filter: 'blur(80px)',
          opacity: 0.3,
          pointerEvents: 'none',
        }}
      />

      {/* Main content */}
      <div
        ref={contentRef}
        style={{
          textAlign: 'center',
          zIndex: 1,
          maxWidth: '700px',
          padding: '2rem',
          opacity: 0,
          transform: 'translateY(28px)',
          transition: 'opacity 1.4s ease, transform 1.4s ease',
        }}
      >
        {/* Eyebrow */}
        <p
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.38em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '2.5rem',
            fontWeight: 300,
          }}
        >
          Faith · Stillness · Self-Care
        </p>

        {/* Headline */}
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(3.5rem, 7vw, 6rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1.05,
            color: 'var(--warm-text)',
            marginBottom: '2rem',
            letterSpacing: '-0.01em',
          }}
        >
          Return to<br />stillness.
        </h1>

        {/* Subtext */}
        <p
          style={{
            fontSize: '1rem',
            lineHeight: 2,
            color: 'var(--muted-text)',
            fontWeight: 300,
            maxWidth: '420px',
            margin: '0 auto 3rem',
            letterSpacing: '0.02em',
          }}
        >
          A quiet space for women becoming a softer version of themselves.
        </p>

        {/* CTA */}
        <Link href="#collection" className="btn-ghost">
          Enter the space
        </Link>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '3rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          opacity: 0.35,
        }}
      >
        <div
          className="scroll-line-anim"
          style={{
            width: '0.5px',
            height: '52px',
            background: 'var(--gold)',
          }}
        />
      </div>
    </section>
  )
}
