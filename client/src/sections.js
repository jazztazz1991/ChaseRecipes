// Binder sections in tab order. `tag` is the recipe tag that puts a recipe in the section.
export const SECTIONS = [
  { id: 'appetizers', tag: 'appetizer', name: 'Appetizers', color: '#e9a23b' },
  { id: 'soups', tag: 'soup', name: 'Soups', color: '#86b56f' },
  { id: 'casseroles', tag: 'casserole', name: 'Casseroles', color: '#c9764a' },
  { id: 'main-dishes', tag: 'main-dish', name: 'Main Dishes', color: '#6b9bd6' },
  { id: 'desserts', tag: 'dessert', name: 'Desserts', color: '#d98bb3' },
]

export function findSection(id) {
  return SECTIONS.find((section) => section.id === id)
}

export function sectionOfRecipe(recipe) {
  return SECTIONS.find((section) => recipe.tags.includes(section.tag))
}

export function recipesInSection(recipes, section) {
  return recipes.filter((recipe) => recipe.tags.includes(section.tag))
}

export function recipePath(recipe) {
  return `/s/${sectionOfRecipe(recipe).id}/${recipe.slug}`
}
