import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Natural Savior — Return to Stillness',
  description:
    'A faith-led approach to self-care. Rooted in intention. Guided by stillness. Created for the woman who feels the shift and is learning to embrace it with softness.',
  keywords: 'natural skincare, faith-led self-care, holistic beauty, womens wellness, intentional living',
  openGraph: {
    title: 'Natural Savior — Return to Stillness',
    description: 'A quiet space for women becoming a softer version of themselves.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
