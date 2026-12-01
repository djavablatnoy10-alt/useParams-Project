export default function Rating({ count, full = false }) {
  return (
    <p className="reviews">
      <span className="stars" aria-hidden="true">★★★★★</span>
      {full && <strong>Customer ratings</strong>}
      <span>({count.toLocaleString('en-US')})</span>
    </p>
  )
}