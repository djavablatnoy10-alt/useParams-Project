import { useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import CatalogPage from './pages/CatalogPage'
import ProductPage from './pages/ProductPage'
import SavedProductsPage from './pages/SavedProductsPage'
import { SiteHeader, SiteFooter } from './components/SiteChrome'
import { products } from './data/products'
import './App.css'

export default function App() {
  const [cart, setCart] = useState({})
  const [favorites, setFavorites] = useState([])
  const { pathname } = useLocation()

  function addToCart(id, quantity) {
    setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + quantity }))
  }

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id)
      ? current.filter((favoriteId) => favoriteId !== id)
      : [...current, id])
  }

  function removeFromCart(id) {
    setCart((current) => {
      const remaining = { ...current }
      delete remaining[id]
      return remaining
    })
  }

  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0)

  return (
    <>
      <SiteHeader cartCount={cartCount} showNavigation={pathname.startsWith('/products/')} />
      <main>
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          {/* :id — изменяемая часть адреса: /products/1, /products/2 и т. д. */}
          <Route path="/products/:id" element={
            <ProductPage addToCart={addToCart} favorites={favorites} toggleFavorite={toggleFavorite} />
          } />
          <Route path="/cart" element={
            <SavedProductsPage
              title="Shopping cart"
              icon={<ShoppingCart size={24} />}
              items={products.filter(({ id }) => cart[id])}
              quantities={cart}
              emptyMessage="Your cart is empty."
              onRemove={removeFromCart}
            />
          } />
          <Route path="/wishlist" element={
            <SavedProductsPage
              title="Wishlist"
              icon={<Heart size={24} />}
              items={products.filter(({ id }) => favorites.includes(id))}
              emptyMessage="Your wishlist is empty."
              onRemove={toggleFavorite}
            />
          } />
          <Route path="*" element={
            <section className="container empty-state">
              <h1>Page not found</h1>
              <Link className="button" to="/">Back to shop</Link>
            </section>
          } />
        </Routes>
      </main>
      <SiteFooter />
    </>
  )
}
