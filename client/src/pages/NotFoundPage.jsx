import FlipLink from '../navigation/FlipLink.jsx'

export default function NotFoundPage() {
  return (
    <>
      <h1 className="page-title">Not in the binder</h1>
      <p className="status">This page doesn’t exist. It may have moved or been removed.</p>
      <p className="status">
        <FlipLink to="/contents" direction="back" className="button">
          Go to Contents
        </FlipLink>
      </p>
    </>
  )
}
