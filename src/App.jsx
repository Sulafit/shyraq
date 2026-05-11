import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Tours from './components/Tours'
import About from './components/About'
import Gallery from './components/Gallery'
import WhyChoose from './components/WhyChoose'
import CTA from './components/CTA'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

function App() {
  return (
    <div className="min-h-screen bg-[#0e0b07] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Tours />
        <About />
        <Gallery />
        <WhyChoose />
        <CTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
