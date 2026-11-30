// Shared loading/error display. The free API server sleeps when idle and can take
// up to a minute to wake, so loading says so rather than looking broken.
export default function StatusMessage({ status, onRetry }) {
  if (status === 'loading') {
    return (
      <p className="status" role="status">
        Waking up the kitchen… The first visit in a while can take up to a minute.
      </p>
    )
  }
  return (
    <div className="status" role="alert">
      <p>Couldn’t load the recipes. Check your connection and try again.</p>
      {onRetry && (
        <button type="button" className="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}
