'use client'

import { useEffect, useRef } from 'react'

const pillars = [
  {
    numeral: 'I',
    title: 'Stillness',
    body: 'In a world that asks for constant movement, this is your permission to pause.',
  },
  {
    numeral: 'II',
    title: 'Alignment',
    body: 'To come back into rhythm with who you truly are.',
  },
  {
    numeral: 'III',
    title: 'Rest',
    body: 'Not as a reward… but as a necessity.',
  },
  {
    numeral: 'IV',
    title: 'Becoming',
    body: 'You are unfolding — in your own time.',
  },
]

export default function Experience() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    )
    el.querySelectorAll('.fade-in').forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        padding: '9rem 4rem',
        background: 'var(--cream)',
      }}
    >
      {/* Label */}
      <p className="section-label fade-in" style={{ textAlign: 'center', marginBottom: '5rem' }}>
        The experience
      </p>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          maxWidth: '1100px',
          margin: '0 auto',
        }}
        className="experience-grid"
      >
        {pillars.map((pillar, i) => (
          <div
            key={pillar.title}
            className={`fade-in ${i > 0 ? `delay-${i}` : ''}`}
            style={{
              padding: '3.5rem 2.5rem',
              borderLeft: i > 0 ? '0.5px solid rgba(196,169,106,0.2)' : 'none',
              transition: 'background 0.5s ease',
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLDivElement).style.background = 'var(--parchment)')
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLDivElement).style.background = 'transparent')
            }
          >
            {/* Roman numeral */}
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '3rem',
                color: 'var(--gold-light)',
                lineHeight: 1,
                marginBottom: '1.5rem',
                fontWeight: 300,
              }}
            >
              {pillar.numeral}
            </div>

            {/* Title */}
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1.4rem',
                fontStyle: 'italic',
                fontWeight: 400,
                color: 'var(--warm-text)',
                marginBottom: '1.2rem',
              }}
            >
              {pillar.title}
            </h3>

            {/* Body */}
            <p
              style={{
                fontSize: '0.88rem',
                lineHeight: 1.95,
                color: 'var(--muted-text)',
                fontWeight: 300,
              }}
            >
              {pillar.body}
            </p>
          </div>
        ))}
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .experience-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .experience-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
