import { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [cartItems, setCartItems]       = useState([])   // { product, qty }
  const [wishlistItems, setWishlistItems] = useState([]) // product objects

  // ── Cart ──────────────────────────────────────────────────────────────────
  const addToCart = useCallback((product, qty = product.minQty || 1) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.product.id === product.id)
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id ? { ...i, qty: i.qty + qty } : i
        )
      }
      return [...prev, { product, qty }]
    })
  }, [])

  const removeFromCart = useCallback((productId) => {
    setCartItems(prev => prev.filter(i => i.product.id !== productId))
  }, [])

  const updateCartQty = useCallback((productId, qty) => {
    setCartItems(prev => prev.map(i =>
      i.product.id === productId ? { ...i, qty } : i
    ))
  }, [])

  const clearCart = useCallback(() => setCartItems([]), [])

  const isInCart = useCallback(
    (productId) => cartItems.some(i => i.product.id === productId),
    [cartItems]
  )

  // ── Wishlist ──────────────────────────────────────────────────────────────
  const toggleWishlist = useCallback((product) => {
    setWishlistItems(prev => {
      const exists = prev.some(p => p.id === product.id)
      return exists ? prev.filter(p => p.id !== product.id) : [...prev, product]
    })
  }, [])

  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems(prev => prev.filter(p => p.id !== productId))
  }, [])

  const clearWishlist = useCallback(() => setWishlistItems([]), [])

  const isWishlisted = useCallback(
    (productId) => wishlistItems.some(p => p.id === productId),
    [wishlistItems]
  )

  return (
    <AppContext.Provider value={{
      cartItems, addToCart, removeFromCart, updateCartQty, clearCart, isInCart,
      wishlistItems, toggleWishlist, removeFromWishlist, clearWishlist, isWishlisted,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}