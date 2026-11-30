import { useEffect, useState } from 'react'

export function useRecipe(slug) {
  // Results are keyed by slug, so moving to another recipe reads as "loading"
  // without resetting state inside the effect.
  const [result, setResult] = useState({ slug: null })

  useEffect(() => {
    const controller = new AbortController()

    fetch(`/api/recipes/${encodeURIComponent(slug)}`, { signal: controller.signal })
      .then(async (response) => {
        if (response.status === 404) return setResult({ slug, status: 'not-found', recipe: null })
        if (!response.ok) throw new Error(`The server responded with ${response.status}`)
        setResult({ slug, status: 'ready', recipe: await response.json() })
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setResult({ slug, status: 'error', recipe: null, error })
      })

    return () => controller.abort()
  }, [slug])

  return result.slug === slug ? result : { status: 'loading', recipe: null }
}
