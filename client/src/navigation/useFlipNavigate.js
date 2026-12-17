import { useCallback } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate } from 'react-router-dom'

// Navigates inside a View Transition so the page "flips" (see the flip styles in index.css).
// Browsers without View Transitions just navigate normally.
export function useFlipNavigate() {
  const navigate = useNavigate()

  return useCallback(
    (to, direction = 'forward') => {
      if (!document.startViewTransition) {
        navigate(to)
        return
      }
      document.documentElement.dataset.flip = direction
      // flushSync makes React render the new page inside the transition's callback,
      // so the browser snapshots the new page rather than the old one twice.
      document.startViewTransition(() => flushSync(() => navigate(to)))
    },
    [navigate],
  )
}
