import { useEffect, useMemo, useRef, useState } from 'react'
import { useRecipes } from '../data/RecipesContext.jsx'
import { searchRecipes } from '../lib/search.js'
import FlipLink from '../navigation/FlipLink.jsx'
import { recipePath, sectionOfRecipe } from '../sections.js'
import './SearchDialog.css'

export default function SearchDialog({ open, onClose }) {
  const dialogRef = useRef(null)
  const [query, setQuery] = useState('')
  const { recipes } = useRecipes()
  const results = useMemo(() => searchRecipes(recipes, query), [recipes, query])

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function handleClose() {
    setQuery('')
    onClose()
  }

  return (
    <dialog ref={dialogRef} className="search" onClose={handleClose} aria-label="Search recipes">
      <div className="search-bar">
        <input
          type="search"
          className="search-input"
          placeholder="Recipe, ingredient or person"
          aria-label="Search recipes"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoFocus
        />
        <button type="button" className="button" onClick={handleClose}>
          Close
        </button>
      </div>

      {query.trim() && results.length === 0 && <p className="search-empty">No recipes match “{query}”.</p>}

      <ul className="search-results">
        {results.map((recipe) => {
          const section = sectionOfRecipe(recipe)
          return (
            <li key={recipe.slug}>
              <FlipLink to={recipePath(recipe)} onClick={handleClose} className="recipe-link">
                <span className="recipe-link-title">{recipe.title}</span>
                <span className="recipe-link-section" style={{ '--tab-color': section.color }}>
                  {section.name}
                  {recipe.from && ` · ${recipe.from}`}
                </span>
              </FlipLink>
            </li>
          )
        })}
      </ul>
    </dialog>
  )
}
