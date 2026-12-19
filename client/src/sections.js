// Binder sections in tab order. `tag` is the recipe tag that puts a recipe in the section.
export const SECTIONS = [
  { id: 'appetizers', tag: 'appetizer', name: 'Appetizers', color: '#e9a23b' },
  { id: 'veggies-and-salads', tag: 'veggie-salad', name: 'Veggies & Salads', color: '#86b56f' },
  { id: 'rice-and-potatoes', tag: 'rice-potato', name: 'Rice & Potatoes', color: '#c8b04a' },
  { id: 'casseroles', tag: 'casserole', name: 'Casseroles', color: '#c9764a' },
  { id: 'entrees', tag: 'entree', name: 'Entrees', color: '#6b9bd6' },
  { id: 'desserts', tag: 'dessert', name: 'Desserts', color: '#d98bb3' },
  { id: 'miscellaneous', tag: 'misc', name: 'Miscellaneous', color: '#9a8fc2' },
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
