import Link from 'next/link'

const footerLinks = [
  { label: 'Shop', href: '#collection' },
  { label: 'About', href: '#founder' },
  { label: 'Instagram', href: 'https://instagram.com' },
]

export default function Footer() {
  return (
    <footer
      style={{
        padding: '3.5rem 3rem',
        background: 'var(--warm-text)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.5rem',
      }}
    >
      {/* Logo */}
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--gold-light)',
          fontWeight: 400,
        }}
      >
        Natural Savior
      </div>

      {/* Links */}
      <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {footerLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'rgba(250,246,241,0.35)',
              textDecoration: 'none',
              fontWeight: 300,
              transition: 'color 0.4s ease',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = 'var(--gold-light)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = 'rgba(250,246,241,0.35)')
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Closing line */}
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: 'italic',
          fontSize: '0.88rem',
          color: 'rgba(250,246,241,0.28)',
          fontWeight: 300,
        }}
      >
        With intention, always.
      </p>
    </footer>
  )
}
