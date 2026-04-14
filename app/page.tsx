import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import BrandEssence from '@/components/BrandEssence'
import Experience from '@/components/Experience'
import Products from '@/components/Products'
import Founder from '@/components/Founder'
import EmailCapture from '@/components/EmailCapture'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BrandEssence />
      <Experience />
      <Products />
      <Founder />
      <EmailCapture />
      <Footer />
    </main>
  )
}
