import { useRef } from 'react'

const MIN_DISTANCE = 70

// Returns touch handlers that call onSwipeLeft/onSwipeRight for clearly horizontal swipes.
// Mostly-vertical drags are ignored so scrolling a recipe never turns the page.
export function useSwipe({ onSwipeLeft, onSwipeRight }) {
  const start = useRef(null)

  function onTouchStart(event) {
    start.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null
  }

  function onTouchEnd(event) {
    if (!start.current) return
    const dx = event.changedTouches[0].clientX - start.current.x
    const dy = event.changedTouches[0].clientY - start.current.y
    start.current = null

    if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < 2 * Math.abs(dy)) return
    if (dx < 0) onSwipeLeft?.()
    else onSwipeRight?.()
  }

  return { onTouchStart, onTouchEnd }
}
