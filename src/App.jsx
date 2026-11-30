import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Products from './components/Products.jsx'
import MenuSection from './components/MenuSection.jsx'
import CafeBanner from './components/CafeBanner.jsx'
import Reviews from './components/Reviews.jsx'
import OrderCTA from './components/OrderCTA.jsx'
import Location from './components/Location.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import { CartProvider } from './cart/CartContext.jsx'

export default function App() {
  return (
    <CartProvider>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Products />
        <MenuSection />
        <CafeBanner />
        <Reviews />
        <OrderCTA />
        <Location />
      </main>
      <Footer />
      <WhatsAppFloat />
      <CartDrawer />
    </CartProvider>
  )
}
