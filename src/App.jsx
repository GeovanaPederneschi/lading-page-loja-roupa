import Navbar from './components/Navbar'
import Hero from './components/Hero'
import NovaColecao from './components/NovaColecao'
import Essencia from './components/Essencia'
import Carrossel from './components/Carrossel'
import Depoimentos from './components/Depoimentos'
import Instagram from './components/Instagram'
import CTANewsletter from './components/CTANewsletter'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <NovaColecao />
        <Essencia />
        <Carrossel />
        <Depoimentos />
        <Instagram />
        <CTANewsletter />
      </main>
      <Footer />
    </>
  )
}
