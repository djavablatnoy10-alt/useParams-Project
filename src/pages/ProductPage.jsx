import { useState } from 'react'
import { Check, Heart, Minus, Plus, ShoppingCart } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products'
import ProductGallery from '../components/ProductGallery'
import Rating from '../components/Rating'
import { Breadcrumbs } from '../components/SiteChrome'

export default function ProductPage({ addToCart, favorites, toggleFavorite }) {
  // Маршрут /products/:id даёт id = '2' для адреса /products/2.
  const { id } = useParams()
  const productId = Number(id)
  const product = products.find((item) => item.id === productId)

  if (!product) {
    return (
      <section className="container empty-state">
        <h1>Product not found</h1>
        <Link className="button" to="/">Back to shop</Link>
      </section>
    )
  }

  return (
    <>
      <Breadcrumbs productName={product.name} />
      {/* При смене товара key сбрасывает выбранное фото и количество. */}
      <section className="container product-layout" key={product.id}>
        <ProductGallery product={product} />
        <ProductDetails
          product={product}
          addToCart={addToCart}
          isFavorite={favorites.includes(product.id)}
          toggleFavorite={toggleFavorite}
        />
      </section>
    </>
  )
}

function ProductDetails({ product, addToCart, isFavorite, toggleFavorite }) {
  const [quantity, setQuantity] = useState(1)
  const [addedQuantity, setAddedQuantity] = useState(0)

  function handleAdd() {
    addToCart(product.id, quantity)
    setAddedQuantity(quantity)
  }

  return (
    <div className="product-details">
      <Rating count={product.yulduz} full />
      <h1>{product.name} — {product.description}</h1>

      <dl className="product-facts">
        <div><dt>Sku:</dt><dd>{String(product.id).padStart(4, '0')}</dd></div>
        <div><dt>Category:</dt><dd>Electronics Devices</dd></div>
        <div className="color-list"><dt>Colors:</dt>
          <dd>
            {product.color.map((color) => (
              <span key={color} className="color-label">
                <span className="color-dot" style={{ backgroundColor: color }} aria-hidden="true" />{color}
              </span>
            ))}
          </dd>
        </div>
      </dl>

      <p className="price detail-price">
        ${product.price.toLocaleString('en-US')}
        {product.oldPrice && <del>${product.oldPrice.toLocaleString('en-US')}</del>}
        {product.off && <span className="discount">{product.off}% OFF</span>}
      </p>

      <div className="purchase-controls">
        <div className="quantity" role="group" aria-label="Quantity">
          <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity((current) => current - 1)}><Minus size={17} /></button>
          <span aria-live="polite">{String(quantity).padStart(2, '0')}</span>
          <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((current) => current + 1)}><Plus size={17} /></button>
        </div>
        <button className="button" type="button" onClick={handleAdd}>Add to cart <ShoppingCart size={20} /></button>
        <Link className="button button-outline" to="/cart">View cart</Link>
      </div>
      <div className="product-actions">
        <button type="button" className="text-button" aria-pressed={isFavorite} onClick={() => toggleFavorite(product.id)}>
          <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
          {isFavorite ? 'Saved to wishlist' : 'Add to wishlist'}
        </button>
        {addedQuantity > 0 && <p className="cart-feedback" role="status"><Check size={16} /> Added {addedQuantity} to cart</p>}
      </div>
    </div>
  )
}
