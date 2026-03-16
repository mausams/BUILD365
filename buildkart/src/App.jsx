import { useState, useEffect } from 'react'
import { AppProvider } from './context/AppContext'
import TopBar from './components/TopBar'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import BestSellers from './components/BestSellers'
import Features from './components/Features'
import Footer from './components/Footer'
import WishlistPage from './components/WishlistPage'
import CartPage from './components/CartPage'
import ShopPage from './components/ShopPage'
import ProductDetailPage from './components/ProductDetailPage'
import AccountPage from './components/AccountPage'

function HomePage({ onCategoryClick, onProductClick }) {
  return (
    <main>
      <Hero />
      <Categories onCategoryClick={onCategoryClick} />
      <BestSellers onCategoryClick={onCategoryClick} onProductClick={onProductClick} />
      <Features />
    </main>
  )
}

function AppContent() {
  const [page, setPage] = useState({ type: 'home' })

  const goHome     = ()        => setPage({ type: 'home' })
  const goCategory = (catId)   => setPage({ type: 'shop', categoryId: catId })
  const goProduct  = (product) => setPage({ type: 'product', product })
  const goWishlist = ()        => setPage({ type: 'wishlist' })
  const goCart     = ()        => setPage({ type: 'cart' })
  const goAccount  = ()        => setPage({ type: 'account' })

  // Listen for category navigation from ShopPage "Browse Other Categories"
  useEffect(() => {
    const catHandler = (e) => goCategory(e.detail)
    window.addEventListener('navigate-category', catHandler)
    return () => window.removeEventListener('navigate-category', catHandler)
  }, [])

  // Listen for product navigation from BestSellers cards
  useEffect(() => {
    const prodHandler = (e) => goProduct(e.detail)
    window.addEventListener('navigate-product', prodHandler)
    return () => window.removeEventListener('navigate-product', prodHandler)
  }, [])

  // Scroll to top on every page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [page])

  return (
    <>
      <TopBar />
      <Header
        onLogoClick={goHome}
        onWishlistClick={goWishlist}
        onCartClick={goCart}
        onAccountClick={goAccount}
        onCategoryClick={goCategory}
        onProductClick={goProduct}
      />

      {page.type === 'home'    && <HomePage onCategoryClick={goCategory} onProductClick={goProduct} />}
      {page.type === 'shop'    && <ShopPage categoryId={page.categoryId} onProductClick={goProduct} onGoHome={goHome} />}
      {page.type === 'product' && <ProductDetailPage product={page.product} onGoHome={goHome} onCategoryClick={goCategory} onProductClick={goProduct} />}
      {page.type === 'wishlist'&& <WishlistPage onGoHome={goHome} />}
      {page.type === 'cart'    && <CartPage onGoHome={goHome} />}
      {page.type === 'account' && <AccountPage onGoHome={goHome} />}

      <Footer onCategoryClick={goCategory} />
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}