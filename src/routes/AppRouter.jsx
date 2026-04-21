import { AnimatePresence } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import Loader from '../components/ui/Loader'

const Home = lazy(() => import('../pages/Home'))
const Shop = lazy(() => import('../pages/Shop'))
const ProductDetails = lazy(() => import('../pages/ProductDetails'))
const Cart = lazy(() => import('../pages/Cart'))

function Layout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden transition-colors duration-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(circle_at_top,rgba(181,138,72,0.18),transparent_42%)] dark:bg-[radial-gradient(circle_at_top,rgba(181,138,72,0.14),transparent_42%)]" />
      <Navbar />
      <div className="relative z-10 pt-24">{children}</div>
      <Footer />
    </div>
  )
}

export default function AppRouter() {
  const location = useLocation()

  return (
    <Layout>
      <Suspense fallback={<Loader label="Loading page" />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:productId" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </Layout>
  )
}
