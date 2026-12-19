import ApprovedStamp from '../components/ApprovedStamp.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import { useRecipes } from '../data/RecipesContext.jsx'
import { useCover } from '../data/useCover.js'
import FlipLink from '../navigation/FlipLink.jsx'
import { recipePath, recipesInSection, SECTIONS, sectionOfRecipe } from '../sections.js'

// An extra tag alongside the section tag; the binder has no holiday divider, so it's a shelf, not a tab.
const HOLIDAY_TAG = 'holiday'

export default function ContentsPage() {
  const { status, recipes, reload } = useRecipes()
  const holidayRecipes = recipes.filter((recipe) => recipe.tags.includes(HOLIDAY_TAG))

  return (
    <>
      <WelcomeNote />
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

          {holidayRecipes.length > 0 && (
            <section className="holiday-shelf" aria-labelledby="holiday-heading">
              <h2 id="holiday-heading" className="holiday-heading">
                Holiday Favorites
              </h2>
              <RecipeList recipes={holidayRecipes} />
            </section>
          )}

          <h2 className="page-subtitle">All recipes</h2>
          <RecipeList recipes={recipes} />
        </>
      )}
    </>
  )
}

// The note inside the front cover. Its words live in the database with the cover, not in this public code.
function WelcomeNote() {
  const welcome = useCover()?.welcome
  if (!welcome?.paragraphs.length) return null

  return (
    <aside className="welcome-note">
      {welcome.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {welcome.signature && <p className="welcome-signature">{welcome.signature}</p>}
    </aside>
  )
}

function RecipeList({ recipes }) {
  return (
    <ul className="recipe-list">
      {recipes.map((recipe) => {
        const section = sectionOfRecipe(recipe)
        return (
          <li key={recipe.slug}>
            <FlipLink to={recipePath(recipe)} className="recipe-link">
              <span className="recipe-link-title">
                {recipe.title}
                {recipe.approved && <ApprovedStamp size="small" />}
              </span>
              <span className="recipe-link-section" style={{ '--tab-color': section.color }}>
                {section.name}
              </span>
            </FlipLink>
          </li>
        )
      })}
    </ul>
  )
}
