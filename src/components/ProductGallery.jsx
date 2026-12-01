import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ProductImage from './ProductImage'

export default function ProductGallery({ product }) {
  // Здесь храним индекс выбранного фото. 0 — первое фото в массиве.
  const [activeImage, setActiveImage] = useState(0)
  const imageCount = product.img.length

  function changeImage(step) {
    setActiveImage((current) => (current + step + imageCount) % imageCount)
  }

  return (
    <div className="product-gallery">
      <div className="main-image">
        <ProductImage key={activeImage} sources={[product.img[activeImage]]} alt={product.name + ', image ' + (activeImage + 1)} />
      </div>
      <div className="gallery-controls">
        {imageCount > 1 && <button className="gallery-arrow" type="button" aria-label="Previous photo" onClick={() => changeImage(-1)}><ChevronLeft size={20} /></button>}
        <div className="image-thumbnails" role="group" aria-label="Product photos">
          {product.img.map((image, index) => (
            <button
              type="button"
              className={activeImage === index ? 'thumbnail is-active' : 'thumbnail'}
              key={image}
              onClick={() => setActiveImage(index)}
              aria-label={'Show photo ' + (index + 1)}
              aria-pressed={activeImage === index}
            >
              <ProductImage sources={[image]} alt="" />
            </button>
          ))}
        </div>
        {imageCount > 1 && <button className="gallery-arrow" type="button" aria-label="Next photo" onClick={() => changeImage(1)}><ChevronRight size={20} /></button>}
      </div>
    </div>
  )
}
