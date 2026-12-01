import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Rating from '../components/Rating'
import ProductImage from '../components/ProductImage'
import { Breadcrumbs, SearchBox } from '../components/SiteChrome'
import { products } from '../data/products'

const sorters = {
  popular: (first, second) => second.yulduz - first.yulduz,
  'price-low': (first, second) => first.price - second.price,
  'price-high': (first, second) => second.price - first.price,
}

export default function CatalogPage() {
  const [searchParams] = useSearchParams()
  const [sort, setSort] = useState('default')
  const query = searchParams.get('search') ?? ''
  const searchText = query.toLowerCase()
  const matches = products.filter(({ name, description }) =>
    (name + ' ' + description).toLowerCase().includes(searchText)
  )
  const compare = sorters[sort]
  if (compare) matches.sort(compare)

  return (
    <>
      <Breadcrumbs />
      <section className="container catalog">
        <h1 className="sr-only">Electronics Devices</h1>
        <div className="catalog-toolbar">
          <SearchBox key={query} initialValue={query} label="Search the catalog" />
          <label className="sort-control">
            Sort by:
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="default">Featured</option>
              <option value="popular">Most popular</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>
        <div className="active-filters">
          <div>
            <span>Active filters:</span>
            <strong>Electronics Devices</strong>
            {query && <Link className="filter-chip" to="/" aria-label={'Clear search for ' + query}>{query} ×</Link>}
          </div>
          <p role="status"><strong>{matches.length}</strong> {matches.length === 1 ? 'result' : 'results'} found.</p>
        </div>

        {matches.length ? (
          <div className="product-grid">
            {matches.map((product) => (
              <Link className="product-card" to={'/products/' + product.id} key={product.id}>
                <div className="card-image">
                  <ProductImage sources={product.img} alt="" lazy />
                  {product.off && <span className="discount">{product.off}% OFF</span>}
                </div>
                <Rating count={product.yulduz} />
                <h2>{product.name} {product.description}</h2>
                <p className="price">
                  {product.oldPrice && <del>${product.oldPrice.toLocaleString('en-US')}</del>}
                  ${product.price.toLocaleString('en-US')}
                </p>
              </Link>
            ))}
          </div>
        ) : <p className="empty-state">No products match your search.</p>}
      </section>
    </>
  )
}
