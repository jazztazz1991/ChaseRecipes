import { useEffect, useState } from 'react'

// Resolves to null while loading, or if no cover has been set, so the page can show its plain fallback.
export function useCover() {
  const [cover, setCover] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/cover', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then(setCover)
      .catch((error) => {
        if (error.name !== 'AbortError') setCover(null)
      })

    return () => controller.abort()
  }, [])

  return cover
}
