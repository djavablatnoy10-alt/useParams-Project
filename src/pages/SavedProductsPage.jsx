import { Link } from 'react-router-dom'

export default function SavedProductsPage({ title, icon, items, quantities, emptyMessage, onRemove }) {
  return (
    <section className="container saved-page">
      <h1>{icon} {title}</h1>
      {items.length === 0 && <p className="muted">{emptyMessage}</p>}

      {items.map(({ id, name }) => (
        <div className="saved-row" key={id}>
          <Link to={'/products/' + id}>{name}</Link>
          {quantities && <span>Qty: {quantities[id]}</span>}
          <button type="button" className="text-button" onClick={() => onRemove(id)}>Remove</button>
        </div>
      ))}

      <Link className="button" to="/">Back to shop</Link>
    </section>
  )
}
