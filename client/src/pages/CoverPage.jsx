import CoverFood from '../components/CoverFood.jsx'
import { useCover } from '../data/useCover.js'
import FlipLink from '../navigation/FlipLink.jsx'
import './CoverPage.css'

// The cover's words and photo come from the database so the family's names and picture
// stay out of the public repo. Until they load (or if none is set) a plain cover shows.
export default function CoverPage() {
  const cover = useCover()

  return (
    <div className="cover-desk">
      <FlipLink to="/contents" className="cover" aria-label="Open the recipe binder">
        <div className="cover-sheet">
          <div className="cover-paper">
            <CoverFood side="left" />
            <div className="cover-content">
              <h1 className="cover-title">{cover?.title ?? 'Chase Family Recipes'}</h1>
              {cover && <CoverDetails cover={cover} />}
              <span className="cover-open">Open</span>
            </div>
            <CoverFood side="bottom" />
          </div>
        </div>
      </FlipLink>
    </div>
  )
}

function CoverDetails({ cover }) {
  return (
    <>
      {cover.recipient && (
        <p className="cover-dedication">
          {cover.dedication}
          <strong className="cover-recipient">{cover.recipient}</strong>
        </p>
      )}
      {cover.hasPhoto && <img className="cover-photo" src="/api/cover/photo" alt="" />}
      {cover.captionLines.length > 0 && (
        <p className="cover-caption">
          {cover.captionLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      )}
    </>
  )
}
