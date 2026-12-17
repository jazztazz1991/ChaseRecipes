import FlipLink from '../navigation/FlipLink.jsx'
import { SECTIONS } from '../sections.js'

export default function SectionTabs({ activeId }) {
  return (
    <nav className="tabs" aria-label="Binder sections">
      {SECTIONS.map((section) => (
        <FlipLink
          key={section.id}
          to={`/s/${section.id}`}
          className="tab"
          style={{ '--tab-color': section.color }}
          aria-current={section.id === activeId ? 'page' : undefined}
        >
          {section.name}
        </FlipLink>
      ))}
    </nav>
  )
}
