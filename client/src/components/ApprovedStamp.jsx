import './ApprovedStamp.css'

// A red rubber stamp for Grandma's favorites: large on the recipe sheet, small in recipe lists.
export default function ApprovedStamp({ size = 'large' }) {
  if (size === 'small') {
    return <span className="stamp stamp-small">★ Grandma Fuzzy Approved</span>
  }

  return (
    <span className="stamp stamp-large">
      <span className="stamp-name">Grandma Fuzzy</span>
      <span className="stamp-word">Approved</span>
      <span className="stamp-stars" aria-hidden="true">
        ★ ★ ★
      </span>
    </span>
  )
}
