import { ChevronDown, ChevronRight, Headphones, Heart, House, Phone, Search, ShoppingCart } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const categories = [
  ['Smartphones', 'smartphone'],
  ['Headphones', 'headphones'],
  ['Computers & monitors', 'computer'],
  ['TV & home theater', 'tv'],
]

export function SearchBox({ initialValue = '', label = 'Search products' }) {
  const navigate = useNavigate()

  function search(event) {
    event.preventDefault()
    const query = new FormData(event.currentTarget).get('search').trim()
    navigate(query ? '/?search=' + encodeURIComponent(query) : '/')
  }

  return (
    <form className="search-box" onSubmit={search} role="search" aria-label={label}>
      <input type="search" name="search" defaultValue={initialValue} aria-label={label} placeholder="Search for anything..." />
      <button type="submit" aria-label="Search"><Search size={20} /></button>
    </form>
  )
}

function Brand() {
  return <Link className="brand" to="/"><span className="brand-mark" aria-hidden="true" /> CLICON</Link>
}

export function SiteHeader({ cartCount, showNavigation }) {
  return (
    <header>
      <div className="site-header">
        <div className="container header-layout">
          <Brand />
          <SearchBox label="Search the shop" />
          <div className="header-actions">
            <Link className="header-action" to="/cart" aria-label={'Cart, ' + cartCount + ' items'}>
              <ShoppingCart size={25} />
              <span className="cart-count">{cartCount}</span>
            </Link>
            <Link className="header-action" to="/wishlist" aria-label="Wishlist"><Heart size={25} /></Link>
          </div>
        </div>
      </div>
      {showNavigation && (
        <nav className="utility-nav" aria-label="Shop navigation">
          <div className="container utility-layout">
            <details className="category-menu">
              <summary>All categories <ChevronDown size={16} /></summary>
              <div>
                <Link to="/">All products</Link>
                {categories.map(([name, query]) => <Link key={query} to={'/?search=' + query}>{name}</Link>)}
              </div>
            </details>
            <a href="#support"><Headphones size={18} /> Customer support</a>
            <a className="support-phone" href="tel:+16295550129"><Phone size={18} /> (629) 555-0129</a>
          </div>
        </nav>
      )}
    </header>
  )
}

export function Breadcrumbs({ productName }) {
  return (
    <nav className="breadcrumb-bar" aria-label="Breadcrumb">
      <div className="container breadcrumbs">
        <Link to="/"><House size={16} /> Home</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <Link to="/">Shop</Link>
        <ChevronRight size={14} aria-hidden="true" />
        {productName ? (
          <>
            <Link to="/">Electronics Devices</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{productName}</span>
          </>
        ) : <span aria-current="page">Electronics Devices</span>}
      </div>
    </nav>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="support">
      <div className="container footer-grid">
        <div>
          <Brand />
          <p>Customer support</p>
          <a className="footer-contact" href="tel:+16295550129">(629) 555-0129</a>
          <a href="mailto:info@kinbo.com">info@kinbo.com</a>
        </div>
        <div>
          <h2>Top category</h2>
          {categories.map(([name, query]) => <Link key={query} to={'/?search=' + query}>{name}</Link>)}
        </div>
        <div>
          <h2>Quick links</h2>
          <Link to="/">Shop products</Link>
          <Link to="/cart">Shopping cart</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>
        <div>
          <h2>Popular tags</h2>
          <div className="footer-tags">
            {['Samsung', 'TV', 'Headphones', 'Dell', 'HDMI', 'TOZO'].map((tag) => (
              <Link key={tag} to={'/?search=' + encodeURIComponent(tag)}>{tag}</Link>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">CLICON · Electronics shop</div>
    </footer>
  )
}