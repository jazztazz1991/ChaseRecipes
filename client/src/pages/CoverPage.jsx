import FlipLink from '../navigation/FlipLink.jsx'
import './CoverPage.css'

// Stand-in cover until the family's own cover design is added.
export default function CoverPage() {
  return (
    <div className="cover-desk">
      <FlipLink to="/contents" className="cover" aria-label="Open the Chase Family Recipes binder">
        <span className="cover-title">Chase Family Recipes</span>
        <span className="cover-open">Open</span>
      </FlipLink>
    </div>
  )
}
