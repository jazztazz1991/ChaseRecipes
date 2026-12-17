import { Link } from 'react-router-dom'
import { useFlipNavigate } from './useFlipNavigate.js'

export default function FlipLink({ to, direction, onClick, ...props }) {
  const flipNavigate = useFlipNavigate()

  function handleClick(event) {
    onClick?.(event)
    // Let the browser handle new-tab and modified clicks as usual.
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    flipNavigate(to, direction)
  }

  return <Link {...props} to={to} onClick={handleClick} />
}
