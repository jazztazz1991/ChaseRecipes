import { useParams } from 'react-router-dom'
import ApprovedStamp from '../components/ApprovedStamp.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import { useRecipes } from '../data/RecipesContext.jsx'
import { useRecipe } from '../data/useRecipe.js'
import { formatMinutes, formatQuantity, formatUnit } from '../lib/format.js'
import FlipLink from '../navigation/FlipLink.jsx'
import { useFlipNavigate } from '../navigation/useFlipNavigate.js'
import { useSwipe } from '../navigation/useSwipe.js'
import { findSection, recipesInSection } from '../sections.js'
import NotFoundPage from './NotFoundPage.jsx'
import './RecipePage.css'

export default function RecipePage() {
  const { sectionId, slug } = useParams()
  const section = findSection(sectionId)
  const { status, recipe } = useRecipe(slug)
  const { previous, next } = useNeighbors(section, slug)
  const flipNavigate = useFlipNavigate()
  const swipeHandlers = useSwipe({
    onSwipeLeft: () => next && flipNavigate(next, 'forward'),
    onSwipeRight: () => previous && flipNavigate(previous, 'back'),
  })

  if (!section || status === 'not-found') return <NotFoundPage />
  if (status !== 'ready') return <StatusMessage status={status} />

  return (
    <article className="sheet" {...swipeHandlers}>
      <header className="sheet-header">
        <h1 className="sheet-title">{recipe.title}</h1>
        {recipe.from && <p className="sheet-credit">{recipe.from}</p>}
        <RecipeMeta recipe={recipe} />
        {recipe.notes && <p className="sheet-notes">{recipe.notes}</p>}
        {recipe.handwrittenNotes && <p className="sheet-handwritten">{recipe.handwrittenNotes}</p>}
        {recipe.approved && (
          <div className="sheet-stamp">
            <ApprovedStamp />
          </div>
        )}
      </header>

      <section aria-labelledby="ingredients-heading">
        <h2 id="ingredients-heading" className="sheet-heading">
          Ingredients
        </h2>
        {recipe.ingredientGroups.map((group, index) => (
          <IngredientGroup key={group.name ?? index} group={group} />
        ))}
      </section>

      <section aria-labelledby="directions-heading">
        <h2 id="directions-heading" className="sheet-heading">
          Directions
        </h2>
        <ol className="directions">
          {recipe.steps.map((step, index) => (
            <li key={index}>{step.text}</li>
          ))}
        </ol>
      </section>

      <nav className="sheet-pager" aria-label="Other recipes in this section">
        {previous ? (
          <FlipLink to={previous} direction="back" className="button">
            ‹ Previous
          </FlipLink>
        ) : (
          <span />
        )}
        {next && (
          <FlipLink to={next} className="button">
            Next ›
          </FlipLink>
        )}
      </nav>
    </article>
  )
}

function useNeighbors(section, slug) {
  const { recipes } = useRecipes()
  if (!section) return {}
  const sectionRecipes = recipesInSection(recipes, section)
  const index = sectionRecipes.findIndex((recipe) => recipe.slug === slug)
  const pathAt = (i) => (sectionRecipes[i] ? `/s/${section.id}/${sectionRecipes[i].slug}` : null)
  return { previous: index > 0 ? pathAt(index - 1) : null, next: index >= 0 ? pathAt(index + 1) : null }
}

function RecipeMeta({ recipe }) {
  const parts = [
    recipe.servings && `Serves ${recipe.servings}`,
    recipe.prepMinutes && `Prep ${formatMinutes(recipe.prepMinutes)}`,
    recipe.cookMinutes && `Cook ${formatMinutes(recipe.cookMinutes)}`,
  ].filter(Boolean)
  if (parts.length === 0) return null
  return <p className="sheet-meta">{parts.join(' · ')}</p>
}

function IngredientGroup({ group }) {
  return (
    <>
      {group.name && <h3 className="ingredient-group-name">{group.name}</h3>}
      <ul className="ingredients">
        {group.items.map((item) => (
          <li key={item.id} className={item.optional ? 'ingredient-optional' : undefined}>
            <span className="ingredient-amount">
              {formatQuantity(item.qty)} {formatUnit(item.unit, item.qty)}
            </span>
            <span>
              {item.item}
              {item.note && <span className="ingredient-note">, {item.note}</span>}
              {item.optional && <span className="ingredient-note"> (optional)</span>}
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}
