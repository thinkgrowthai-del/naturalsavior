'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const navLinks = [
  { label: 'The Brand', href: '#essence' },
  { label: 'Experience', href: '#experience' },
  { label: 'Collection', href: '#collection' },
  { label: 'Our Story', href: '#founder' },
  { label: 'Join Us', href: '#join' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '1.4rem 3rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(250,246,241,0.92)' : 'rgba(250,246,241,0.6)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: scrolled ? '0.5px solid rgba(196,169,106,0.18)' : '0.5px solid transparent',
        transition: 'all 0.6s ease',
      }}
    >
      {/* Logo */}
      <Link
        href="#"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.15rem',
          fontWeight: 400,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--warm-text)',
          textDecoration: 'none',
        }}
      >
        Natural Savior
      </Link>

      {/* Desktop links */}
      <div
        style={{
          display: 'flex',
          gap: '2.5rem',
          alignItems: 'center',
        }}
        className="hidden md:flex"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--muted-text)',
              textDecoration: 'none',
              fontWeight: 300,
              transition: 'color 0.4s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted-text)')}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
