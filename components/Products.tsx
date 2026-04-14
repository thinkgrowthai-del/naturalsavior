'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

const products = [
  {
    name: 'The Anointing Blend',
    category: 'Ritual Oil',
    bg: 'linear-gradient(145deg, #F2EBE0, #E8D9B4)',
    orb: 'rgba(196,169,106,0.3)',
  },
  {
    name: 'Morning Calm Mist',
    category: 'Hydration Ritual',
    bg: 'linear-gradient(145deg, #E8E0F0, #D4C9E8)',
    orb: 'rgba(138,158,132,0.3)',
  },
  {
    name: 'Still Waters Butter',
    category: 'Nourishment',
    bg: 'linear-gradient(145deg, #C8D4C3, #EBF0E8)',
    orb: 'rgba(196,169,106,0.25)',
  },
  {
    name: 'Sacred Space Candle',
    category: 'Atmosphere',
    bg: 'linear-gradient(145deg, #F2EBE0, #C8D4C3)',
    orb: 'rgba(201,190,221,0.4)',
  },
]

export default function Products() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    el.querySelectorAll('.fade-in').forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="collection"
      ref={ref}
      style={{
        padding: '9rem 4rem',
        background: 'var(--cream-deep)',
        position: 'relative',
      }}
    >
      {/* Top divider */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          right: '10%',
          height: '0.5px',
          background: 'linear-gradient(90deg, transparent, var(--gold-light), transparent)',
        }}
      />

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <p className="section-label fade-in" style={{ marginBottom: '1.5rem' }}>
          The collection
        </p>
        <p
          className="fade-in delay-1"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(1.3rem, 2.5vw, 1.6rem)',
            fontStyle: 'italic',
            color: 'var(--muted-text)',
            fontWeight: 300,
          }}
        >
          Created to support your quiet moments.
        </p>
      </div>

      {/* Products grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '2rem',
          maxWidth: '1100px',
          margin: '0 auto 4rem',
        }}
        className="products-grid"
      >
        {products.map((product, i) => (
          <div
            key={product.name}
            className={`fade-in ${i > 0 ? `delay-${i}` : ''}`}
            style={{
              background: 'var(--parchment)',
              border: '0.5px solid rgba(196,169,106,0.15)',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'transform 0.5s ease, box-shadow 0.5s ease',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLDivElement
              el.style.transform = 'translateY(-6px)'
              el.style.boxShadow = '0 20px 60px rgba(61,53,48,0.06)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLDivElement
              el.style.transform = 'translateY(0)'
              el.style.boxShadow = 'none'
            }}
          >
            {/* Image placeholder */}
            <div
              style={{
                height: '260px',
                background: product.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  background: product.orb,
                }}
              />
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '0.75rem',
                  color: 'var(--light-text)',
                  letterSpacing: '0.1em',
                }}
              >
                {product.category}
              </span>
            </div>

            {/* Info */}
            <div style={{ padding: '1.4rem 1.5rem 1.8rem' }}>
              <p
                style={{
                  fontSize: '0.62rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--sage)',
                  fontWeight: 300,
                  marginBottom: '0.5rem',
                }}
              >
                {product.category}
              </p>
              <h4
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.1rem',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: 'var(--warm-text)',
                }}
              >
                {product.name}
              </h4>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center' }}>
        <Link href="#" className="btn-ghost fade-in delay-2">
          Explore the collection
        </Link>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .products-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .products-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
