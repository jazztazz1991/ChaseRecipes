import StatusMessage from '../components/StatusMessage.jsx'
import { useRecipes } from '../data/RecipesContext.jsx'
import FlipLink from '../navigation/FlipLink.jsx'
import { recipePath, recipesInSection, SECTIONS, sectionOfRecipe } from '../sections.js'

export default function ContentsPage() {
  const { status, recipes, reload } = useRecipes()

  return (
    <>
      <h1 className="page-title">Contents</h1>
      {status !== 'ready' ? (
        <StatusMessage status={status} onRetry={reload} />
      ) : (
        <>
          <ul className="contents-sections">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <FlipLink to={`/s/${section.id}`} className="contents-section" style={{ '--tab-color': section.color }}>
                  <span>{section.name}</span>
                  <span className="contents-count">{recipesInSection(recipes, section).length}</span>
                </FlipLink>
              </li>
            ))}
          </ul>

          <h2 className="page-subtitle">All recipes</h2>
          <ul className="recipe-list">
            {recipes.map((recipe) => {
              const section = sectionOfRecipe(recipe)
              return (
                <li key={recipe.slug}>
                  <FlipLink to={recipePath(recipe)} className="recipe-link">
                    <span className="recipe-link-title">{recipe.title}</span>
                    <span className="recipe-link-section" style={{ '--tab-color': section.color }}>
                      {section.name}
                    </span>
                  </FlipLink>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </>
  )
}
