import { useLayoutEffect, useState } from 'react'
import { Outlet, useLocation, useMatch } from 'react-router-dom'
import FlipLink from '../navigation/FlipLink.jsx'
import { findSection } from '../sections.js'
import SearchDialog from './SearchDialog.jsx'
import SectionTabs from './SectionTabs.jsx'
import './BinderLayout.css'

export default function BinderLayout() {
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()
  const sectionMatch = useMatch('/s/:sectionId/*')
  const activeSection = findSection(sectionMatch?.params.sectionId)

  // A layout effect runs inside the flip's render, so the new page is captured already scrolled to the top.
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="desk">
      <header className="topbar">
        <FlipLink to="/contents" direction="back" className="topbar-title">
          Chase Family Recipes
        </FlipLink>
        <button type="button" className="button" onClick={() => setSearchOpen(true)}>
          Search
        </button>
      </header>

      <div className="binder" style={{ '--section-color': activeSection?.color ?? 'var(--rule)' }}>
        <SectionTabs activeId={activeSection?.id} />
        <main className="page">
          <Outlet />
        </main>
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
