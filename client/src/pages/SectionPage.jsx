import { useParams } from 'react-router-dom'
import ApprovedStamp from '../components/ApprovedStamp.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import { useRecipes } from '../data/RecipesContext.jsx'
import FlipLink from '../navigation/FlipLink.jsx'
import { findSection, recipesInSection } from '../sections.js'
import NotFoundPage from './NotFoundPage.jsx'

export default function SectionPage() {
  const { sectionId } = useParams()
  const { status, recipes, reload } = useRecipes()
  const section = findSection(sectionId)
  if (!section) return <NotFoundPage />

  const sectionRecipes = recipesInSection(recipes, section)

  return (
    <>
      <h1 className="page-title">{section.name}</h1>
      {status !== 'ready' ? (
        <StatusMessage status={status} onRetry={reload} />
      ) : sectionRecipes.length === 0 ? (
        <p className="status">No recipes in this section yet.</p>
      ) : (
        <ul className="recipe-list">
          {sectionRecipes.map((recipe) => (
            <li key={recipe.slug}>
              <FlipLink to={`/s/${section.id}/${recipe.slug}`} className="recipe-link">
                <span className="recipe-link-title">
                  {recipe.title}
                  {recipe.approved && <ApprovedStamp size="small" />}
                </span>
                {recipe.from && <span className="recipe-link-credit">{recipe.from}</span>}
              </FlipLink>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
